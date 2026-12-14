<?php
/** Validated, consent-first integrations configured by a site administrator. */
if (!defined('ABSPATH')) { exit; }

final class Inth_Consent_Integration_Error extends RuntimeException {
    public array $errors;
    public function __construct(array $errors) {
        $this->errors = $errors;
        parent::__construct(implode(' ', array_values($errors)));
    }
}

final class Inth_Consent_Integrations {
    public static function catalogue(): array {
        static $catalogue = null;
        if ($catalogue === null) { $catalogue = require __DIR__ . '/integration-catalogue.php'; }
        return $catalogue;
    }

    public static function requirement(array $vendor, array $values) {
        if ($vendor['key'] === 'gtag') { return str_starts_with((string) ($values['id'] ?? ''), 'G-') ? 'analytics' : 'marketing'; }
        return $vendor['category'];
    }

    public static function categories($requirement): array {
        return is_string($requirement) ? array($requirement) : $requirement['and'];
    }

    public static function used_categories(array $vendor, array $values): array {
        $categories = self::categories(self::requirement($vendor, $values));
        if ($vendor['key'] === 'cloudflareZaraz') {
            foreach (array('analytics', 'marketing', 'functionality', 'experience') as $category) {
                if (!empty($values[$category . 'Purpose'])) { $categories[] = $category; }
            }
        }
        return array_values(array_unique($categories));
    }

    public static function is_legacy_ga4(array $row): bool {
        return $row['vendor'] === 'gtag' && str_starts_with((string) ($row['values']['id'] ?? ''), 'G-');
    }

    public static function boolean($value): bool {
        if (in_array($value, array(true, '1', 1), true)) { return true; }
        if (in_array($value, array(false, '0', 0, null, ''), true)) { return false; }
        throw new RuntimeException(esc_html__('An integration switch has an invalid value.', 'inth-com'));
    }

    public static function validate(string $key, array $values, bool $enabled): array {
        $catalogue = self::catalogue();
        if (!isset($catalogue[$key])) { throw new RuntimeException(esc_html__('Choose a listed integration.', 'inth-com')); }
        $fields = $catalogue[$key]['fields'];
        $names = array_column($fields, 'name');
        if (array_diff(array_keys($values), $names)) { throw new RuntimeException(esc_html__('This integration contains unsupported settings.', 'inth-com')); }
        $normalized = array();
        $errors = array();
        foreach ($fields as $field) {
            $name = $field['name'];
            $default = $field['kind'] === 'choice' ? ($field['defaultValue'] ?? null) : (($field['kind'] === 'text' && ($field['required'] ?? true) === false) ? '' : null);
            $value = $values[$name] ?? $default;
            if ($field['kind'] === 'toggle') {
                try { $normalized[$name] = self::boolean($value); }
                catch (RuntimeException $error) { $errors[$name] = $error->getMessage(); }
                continue;
            }
            if (!is_string($value)) { $errors[$name] = $field['emptyError'] ?? __('Select a data region.', 'inth-com'); continue; }
            $value = trim($value);
            if (!empty($field['uppercase'])) { $value = strtoupper($value); }
            if ($field['kind'] === 'choice') {
                if (!in_array($value, array_column($field['options'], 'value'), true)) { $errors[$name] = __('Select a listed data region.', 'inth-com'); }
            } elseif ($value === '' && ($field['required'] ?? true) === false) {
                $normalized[$name] = '';
                continue;
            } elseif ($value === '' || strlen($value) > ($field['maxLength'] ?? 256) || !preg_match($field['pattern'], $value)) {
                $errors[$name] = $value === '' ? $field['emptyError'] : $field['formatError'];
            } elseif (($field['format'] ?? '') === 'url') {
                $url = wp_parse_url($value);
                if (!filter_var($value, FILTER_VALIDATE_URL) || ($url['scheme'] ?? '') !== 'https' || empty($url['host']) || isset($url['user']) || isset($url['pass'])) { $errors[$name] = $field['formatError']; }
            }
            $normalized[$name] = $value;
        }
        if ($key === 'pardotTracking') {
            foreach (array('piAId', 'piCId') as $name) {
                if (!isset($errors[$name]) && isset($normalized[$name]) && ((float) $normalized[$name] <= 0 || (float) $normalized[$name] > 9007199254740991)) { $errors[$name] = __('Enter a positive account or campaign ID within the supported number range.', 'inth-com'); }
            }
        }
        if ($key === 'cloudflareZaraz') {
            $purposes = array_values(array_filter($normalized, static fn($value): bool => is_string($value) && $value !== ''));
            if (!$purposes || count($purposes) !== count(array_unique($purposes))) { $errors['form'] = __('Enter at least one Zaraz purpose ID, and use a different ID for each consent category.', 'inth-com'); }
        }
        // phpcs:ignore WordPress.Security.EscapeOutput.ExceptionNotEscaped -- Structured field errors are escaped individually when rendered by the admin UI.
        if ($errors) { throw new Inth_Consent_Integration_Error($errors); }
        return array('vendor' => $key, 'enabled' => $enabled, 'values' => $normalized);
    }

    /** Legacy GA4 becomes an equivalent row without making frontend reads write options. */
    public static function read(array $settings): array {
        if (isset($settings['integrations']) && is_array($settings['integrations'])) {
            $source = $settings['integrations'];
        } else {
            $ga4 = $settings['ga4'] ?? null;
            $source = is_string($ga4) && $ga4 !== '' ? array(array('vendor' => 'gtag', 'enabled' => true, 'values' => array('id' => $ga4))) : array();
        }
        $result = array();
        $seen = array();
        foreach ($source as $row) {
            if (!is_array($row) || !is_string($row['vendor'] ?? null) || !is_array($row['values'] ?? null) || !is_bool($row['enabled'] ?? null) || isset($seen[$row['vendor']])) { continue; }
            try { $result[] = self::validate($row['vendor'], $row['values'], $row['enabled']); }
            catch (RuntimeException $error) { continue; }
            $seen[$row['vendor']] = true;
        }
        return $result;
    }

    public static function fingerprint(array $integration): array {
        $identity = array();
        foreach (self::catalogue()[$integration['vendor']]['fields'] as $field) {
            if (!empty($field['identifies'])) { $identity[$field['name']] = $integration['values'][$field['name']]; }
        }
        return $identity;
    }

    public static function active(array $settings): array {
        return array_values(array_filter(self::read($settings), static fn(array $row): bool => $row['enabled']));
    }

    private static function draft_key(): string {
        return 'inth_consent_draft_' . get_current_user_id() . '_' . hash('sha256', wp_get_session_token());
    }

    public static function remember_draft(array $input, array $errors): void {
        $key = is_string($input['vendor'] ?? null) ? $input['vendor'] : '';
        $catalogue = self::catalogue();
        if (!isset($catalogue[$key])) { return; }
        $values = array();
        foreach ($catalogue[$key]['fields'] as $field) {
            $value = is_array($input['values'] ?? null) ? ($input['values'][$field['name']] ?? null) : null;
            if (is_string($value) && strlen($value) <= 512) { $values[$field['name']] = $value; }
            elseif (is_bool($value)) { $values[$field['name']] = $value; }
            elseif ($field['kind'] === 'toggle') { $values[$field['name']] = false; }
        }
        set_transient(self::draft_key(), array('vendor' => $key, 'values' => $values, 'enabled' => in_array($input['enabled'] ?? null, array('1', true, 1), true), 'errors' => $errors), 5 * MINUTE_IN_SECONDS);
    }

    public static function draft(): ?array {
        $key = self::draft_key();
        $draft = get_transient($key);
        delete_transient($key);
        return is_array($draft) ? $draft : null;
    }
}
