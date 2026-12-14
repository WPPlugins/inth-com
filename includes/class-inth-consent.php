<?php
/** WordPress connection and settings. No external requests happen on activation. */
if (!defined('ABSPATH')) { exit; }
require_once __DIR__ . '/class-inth-consent-integrations.php';

final class Inth_Consent {
    private const SETTINGS = 'inth_consent_settings';
    private const TOKENS = 'inth_consent_tokens';
    private const VERSION = '1.0.1';
    private const PAGE = 'inth-consent';
    private const SETTINGS_PAGE = 'inth-consent-settings';
    private const INTEGRATIONS_PAGE = 'inth-consent-integrations';

    /** Admin page hook names, so assets load only on our own screens. */
    private static array $page_hooks = array();

    public static function register(): void {
        add_action('admin_menu', array(self::class, 'menu'));
        add_action('admin_init', array(self::class, 'redirect_legacy_page'));
        add_action('admin_post_inth_consent_connect', array(self::class, 'connect'));
        add_action('admin_post_inth_consent_callback', array(self::class, 'callback'));
        add_action('admin_post_inth_consent_save', array(self::class, 'save'));
        add_action('admin_post_inth_consent_save_integration', array(self::class, 'save_integration'));
        add_action('admin_post_inth_consent_remove_integration', array(self::class, 'remove_integration'));
        add_action('admin_post_inth_consent_undo_integration', array(self::class, 'undo_integration'));
        add_action('admin_post_inth_consent_disconnect', array(self::class, 'disconnect'));
        add_action('admin_post_inth_consent_refresh', array(self::class, 'refresh'));
        add_action('wp_enqueue_scripts', array(self::class, 'frontend'));
        add_action('wp_footer', array(self::class, 'footer_link'));
        add_action('admin_enqueue_scripts', static function (string $hook): void {
            if (in_array($hook, self::$page_hooks, true)) {
                wp_enqueue_style('inth-consent-admin', plugins_url('../assets/admin.css', __FILE__), array('wp-components'), self::asset_version('admin.css'));
                wp_enqueue_script('inth-consent-admin', plugins_url('../assets/admin.js', __FILE__), array('wp-element', 'wp-components', 'wp-i18n'), self::asset_version('admin.js'), array('in_footer' => true));
                wp_set_script_translations('inth-consent-admin', 'inth-com');
            }
        });
        add_filter('script_loader_tag', array(self::class, 'script_attributes'), 10, 2);
    }

    /** A new URL whenever an admin asset changes, so browsers never mix old CSS with new markup. */
    private static function asset_version(string $file): string {
        // The release ZIP pins file times, so hash the contents instead.
        $hash = hash_file('sha256', dirname(__DIR__) . '/assets/' . $file);
        return self::VERSION . ($hash ? '.' . substr($hash, 0, 12) : '');
    }

    private static function base(): string {
        // Deployment configuration belongs in wp-config.php, never a visitor input.
        $base = defined('INTH_CONSENT_SERVICE_URL') ? INTH_CONSENT_SERVICE_URL : 'https://inth.com';
        if (!is_string($base) || !self::https_url($base)) {
            throw new RuntimeException(esc_html__('Inth requires an HTTPS service URL.', 'inth-com'));
        }
        return rtrim($base, '/');
    }

    private static function https_url(string $url): bool {
        $parts = wp_parse_url($url);
        return is_array($parts) && ($parts['scheme'] ?? '') === 'https' && !empty($parts['host']) && empty($parts['user']) && empty($parts['pass']) && empty($parts['fragment']);
    }

    /** Bind to the configured installation, including its path, not a translated page URL. */
    private static function site_url(): string {
        return trailingslashit((string) get_option('home'));
    }

    private static function settings(): array {
        $value = get_option(self::SETTINGS, array());
        return is_array($value) ? $value : array();
    }

    /** A top-level Inth menu with Dashboard, Settings and Integrations pages. */
    public static function menu(): void {
        $hooks = array(
            add_menu_page(__('Inth', 'inth-com'), __('Inth', 'inth-com'), 'manage_options', self::PAGE, array(self::class, 'render'), self::menu_icon(), 81),
            add_submenu_page(self::PAGE, __('Inth dashboard', 'inth-com'), __('Dashboard', 'inth-com'), 'manage_options', self::PAGE, array(self::class, 'render')),
            add_submenu_page(self::PAGE, __('Inth settings', 'inth-com'), __('Settings', 'inth-com'), 'manage_options', self::SETTINGS_PAGE, array(self::class, 'render_settings')),
            add_submenu_page(self::PAGE, __('Inth integrations', 'inth-com'), __('Integrations', 'inth-com'), 'manage_options', self::INTEGRATIONS_PAGE, array(self::class, 'render_integrations')),
        );
        self::$page_hooks = array_values(array_filter($hooks, 'is_string'));
        foreach (self::$page_hooks as $hook) { add_action('load-' . $hook, array(self::class, 'hide_core_update_notice')); }
    }

    /** Our pages have their own top bar. Core update prompts stay on Dashboard > Updates and every other screen. */
    public static function hide_core_update_notice(): void {
        remove_action('admin_notices', 'update_nag', 3);
        remove_action('network_admin_notices', 'update_nag', 3);
    }

    /** The privacy choices mark. WordPress recolors the fill to match the admin color scheme. */
    private static function menu_icon(): string {
        $svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#a7aaad" d="M8.66 4.56L3 8.8V15.2L8.66 19.44L11.3 15.92L7.4 13V11L11.3 8.08ZM15.34 4.56L21 8.8V15.2L15.34 19.44L12.7 15.92L16.6 13V11L12.7 8.08Z"/></svg>';
        // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode -- WordPress menu icons accept SVG only as a base64 data URI.
        return 'data:image/svg+xml;base64,' . base64_encode($svg);
    }

    /** Earlier versions lived under Settings. Keep saved links and bookmarks working. */
    public static function redirect_legacy_page(): void {
        global $pagenow;
        // Only reads the page name to choose a destination; nothing is written.
        // phpcs:disable WordPress.Security.NonceVerification.Recommended
        if ($pagenow !== 'options-general.php' || !isset($_GET['page']) || sanitize_key(wp_unslash($_GET['page'])) !== self::PAGE || !current_user_can('manage_options')) { return; }
        $query = array();
        foreach (array('integration', 'add-integration', 'add', 'focus-integration') as $key) {
            if (isset($_GET[$key]) && is_string($_GET[$key])) { $query[$key] = sanitize_text_field(wp_unslash($_GET[$key])); }
        }
        // phpcs:enable WordPress.Security.NonceVerification.Recommended
        wp_safe_redirect($query ? self::integrations_url($query) : self::admin_url());
        exit;
    }

    private static function admin_url(): string {
        return admin_url('admin.php?page=' . self::PAGE);
    }

    public static function settings_url(): string {
        return admin_url('admin.php?page=' . self::SETTINGS_PAGE);
    }

    public static function integrations_url(array $query = array()): string {
        return add_query_arg($query, admin_url('admin.php?page=' . self::INTEGRATIONS_PAGE));
    }

    private static function notice_key(): string {
        return 'inth_consent_notice_' . get_current_user_id() . '_' . hash('sha256', wp_get_session_token());
    }

    private static function guard(?string $nonce = null): void {
        if (!current_user_can('manage_options') || is_multisite()) {
            wp_die(esc_html__('Inth requires a single-site administrator.', 'inth-com'), '', array('response' => 403));
        }
        if ($nonce !== null) { check_admin_referer($nonce); }
    }

    private static function finish(string $message, bool $error = false, array $details = array(), ?string $redirect = null): void {
        set_transient(self::notice_key(), array_merge($details, array('message' => $message, 'error' => $error)), 60);
        wp_safe_redirect($redirect ?? self::admin_url());
        exit;
    }

    private static function base64url(string $bytes): string {
        return rtrim(strtr(base64_encode($bytes), '+/', '-_'), '=');
    }

    /** Auth tokens stay encrypted in a non-autoloaded option, never page HTML. */
    private static function store_tokens(array $tokens): void {
        $iv = random_bytes(12);
        $tag = '';
        $ciphertext = openssl_encrypt(wp_json_encode($tokens), 'aes-256-gcm', hash('sha256', wp_salt('auth'), true), OPENSSL_RAW_DATA, $iv, $tag);
        if ($ciphertext === false) { throw new RuntimeException(esc_html__('Could not save connection credentials.', 'inth-com')); }
        update_option(self::TOKENS, base64_encode($iv . $tag . $ciphertext), false);
    }

    private static function tokens(): array {
        if (!extension_loaded('openssl')) { return array(); }
        $stored = get_option(self::TOKENS, '');
        $raw = is_string($stored) ? base64_decode($stored, true) : false;
        if ($raw === false || strlen($raw) < 29) { return array(); }
        $json = openssl_decrypt(substr($raw, 28), 'aes-256-gcm', hash('sha256', wp_salt('auth'), true), OPENSSL_RAW_DATA, substr($raw, 0, 12), substr($raw, 12, 16));
        $value = $json === false ? null : json_decode($json, true);
        return is_array($value) ? $value : array();
    }

    private static function request(string $path, array $args = array()): array {
        $response = wp_safe_remote_request(self::base() . $path, array_merge(array('timeout' => 15, 'redirection' => 0, 'limit_response_size' => 65536), $args));
        if (is_wp_error($response)) { throw new RuntimeException(esc_html__('Could not reach Inth. Check your connection and try again.', 'inth-com')); }
        $status = wp_remote_retrieve_response_code($response);
        $body = json_decode(wp_remote_retrieve_body($response), true);
        if ($status < 200 || $status >= 300 || !is_array($body)) {
            throw new RuntimeException(esc_html__('Inth could not complete this request. Check project access or reconnect.', 'inth-com'));
        }
        return $body;
    }

    private static function exchange(array $body): array {
        $result = self::request('/api/auth/oauth2/token', array('method' => 'POST', 'body' => $body));
        if (empty($result['access_token']) || !is_string($result['access_token']) || strtolower($result['token_type'] ?? '') !== 'bearer' || !is_numeric($result['expires_in'] ?? null)) {
            throw new RuntimeException(esc_html__('Inth returned an invalid connection. Restart from WordPress.', 'inth-com'));
        }
        return array('access_token' => $result['access_token'], 'refresh_token' => $result['refresh_token'] ?? '', 'expires_at' => time() + (int) $result['expires_in'], 'client_id' => $body['client_id']);
    }

    /** Serialize credential writes across administrator requests. */
    private static function update_connection(callable $update) {
        return self::locked_update(self::TOKENS, 'inth_consent_refresh_lock', __('A connection update is in progress. Try again.', 'inth-com'), $update);
    }

    private static function locked_update(string $option, string $name, string $message, callable $update) {
        global $wpdb;
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Mutex ownership must be checked atomically in the database, outside the option cache.
        $previous = $wpdb->get_var($wpdb->prepare("SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", $name));
        if ($previous !== null && (int) $previous > 0 && (int) $previous < time() - 60) {
            $wpdb->query($wpdb->prepare("DELETE FROM {$wpdb->options} WHERE option_name = %s AND option_value = %s", $name, $previous));
        }
        $owner = time() . ':' . bin2hex(random_bytes(16));
        // add_option() uses an upsert, which can overwrite a competing owner's row.
        $acquired = $wpdb->query($wpdb->prepare("INSERT IGNORE INTO {$wpdb->options} (option_name, option_value, autoload) VALUES (%s, %s, 'no')", $name, $owner));
        if ($acquired !== 1) { throw new RuntimeException(esc_html($message)); }
        wp_cache_delete($name, 'options');
        wp_cache_delete('notoptions', 'options');
        wp_cache_delete($option, 'options');
        wp_cache_delete('alloptions', 'options');
        try { return $update(); }
        finally {
            $wpdb->query($wpdb->prepare("DELETE FROM {$wpdb->options} WHERE option_name = %s AND option_value = %s", $name, $owner));
            wp_cache_delete($name, 'options');
        }
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
    }

    private static function refresh_credentials(): array {
        $tokens = self::tokens();
        if (empty($tokens['access_token']) || empty($tokens['client_id'])) { throw new RuntimeException(esc_html__('Connect this site to Inth first.', 'inth-com')); }
        if (($tokens['expires_at'] ?? 0) > time() + 60) { return $tokens; }
        if (empty($tokens['refresh_token'])) { throw new RuntimeException(esc_html__('Your connection expired. Reconnect to Inth.', 'inth-com')); }
        $next = self::exchange(array('grant_type' => 'refresh_token', 'client_id' => $tokens['client_id'], 'refresh_token' => $tokens['refresh_token']));
        if (empty($next['refresh_token'])) { $next['refresh_token'] = $tokens['refresh_token']; }
        if (!empty($tokens['pending_revocations'])) { $next['pending_revocations'] = $tokens['pending_revocations']; }
        self::store_tokens($next);
        return $next;
    }

    private static function headers(array $tokens): array {
        return array('Authorization' => 'Bearer ' . $tokens['access_token'], 'X-Inth-WordPress-Client' => $tokens['client_id']);
    }

    private static function revoke(array $tokens): void {
        if (empty($tokens['client_id']) || empty($tokens['refresh_token'])) {
            throw new RuntimeException(esc_html__('The saved connection cannot be revoked automatically. Contact Inth support.', 'inth-com'));
        }
        self::request('/api/wordpress/disconnect', array(
            'method' => 'POST',
            'headers' => array('Content-Type' => 'application/json', 'X-Inth-WordPress-Client' => $tokens['client_id']),
            'body' => wp_json_encode(array('refreshToken' => $tokens['refresh_token'])),
        ));
    }

    /** Keep failed cleanup encrypted so a later administrator action can retry it. */
    private static function retry_revocations(array $tokens): array {
        $remaining = array();
        foreach ($tokens['pending_revocations'] ?? array() as $previous) {
            try { self::revoke($previous); }
            catch (Throwable $error) { $remaining[] = $previous; }
        }
        if (empty($remaining)) { unset($tokens['pending_revocations']); }
        else { $tokens['pending_revocations'] = $remaining; }
        return $tokens;
    }

    private static function replace_connection(array $tokens, ?array $configuration = null): bool {
        return self::update_connection(static function () use ($tokens, $configuration): bool {
            $previous = self::tokens();
            $tokens['pending_revocations'] = $previous['pending_revocations'] ?? array();
            if (!empty($previous)) {
                unset($previous['pending_revocations']);
                $tokens['pending_revocations'][] = $previous;
            }
            // Persist cleanup before making a network request; never lose the old grant.
            self::store_tokens($tokens);
            $tokens = self::retry_revocations($tokens);
            self::store_tokens($tokens);
            if ($configuration !== null) { self::save_configuration($configuration); }
            return empty($tokens['pending_revocations']);
        });
    }

    public static function connect(): void {
        self::guard('inth_consent_connect');
        try {
            if (!extension_loaded('openssl') || !self::https_url(self::site_url()) || !self::https_url(admin_url('admin-post.php'))) {
                throw new RuntimeException(esc_html__('This integration requires HTTPS and the PHP OpenSSL extension.', 'inth-com'));
            }
            $state = self::base64url(random_bytes(32));
            $verifier = self::base64url(random_bytes(32));
            $client_id = 'inth-wp-' . bin2hex(random_bytes(32));
            $redirect = admin_url('admin-post.php?action=inth_consent_callback');
            set_transient('inth_consent_auth_' . hash('sha256', $state), array('verifier' => $verifier, 'client_id' => $client_id, 'redirect' => $redirect, 'user' => get_current_user_id(), 'session' => hash('sha256', wp_get_session_token())), 10 * MINUTE_IN_SECONDS);
            $url = add_query_arg(array('clientId' => $client_id, 'state' => $state, 'codeChallenge' => self::base64url(hash('sha256', $verifier, true)), 'siteUrl' => self::site_url(), 'redirectUri' => $redirect), self::base() . '/dashboard/wordpress/connect');
            // Destination is the fixed service origin, not a submitted redirect.
            add_filter('allowed_redirect_hosts', static function (array $hosts): array { $hosts[] = wp_parse_url(self::base(), PHP_URL_HOST); return $hosts; });
            wp_safe_redirect($url, 302, 'Inth');
            exit;
        } catch (Throwable $error) { self::finish($error->getMessage(), true); }
    }

    /** A callback must belong to the administrator session that started it. */
    private static function consume_authorization(string $state): array {
            if (!preg_match('/^[A-Za-z0-9_-]{43}$/D', $state)) { throw new RuntimeException(esc_html__('This connection expired. Restart from WordPress.', 'inth-com')); }
            $key = 'inth_consent_auth_' . hash('sha256', $state);
            $pending = get_transient($key);
            if (!is_array($pending) || $pending['user'] !== get_current_user_id() || !hash_equals($pending['session'], hash('sha256', wp_get_session_token()))) {
                throw new RuntimeException(esc_html__('Return using the WordPress administrator session that started the connection.', 'inth-com'));
            }
            delete_transient($key);
            return $pending;
    }

    // phpcs:disable WordPress.Security.NonceVerification.Recommended -- OAuth state is single-use and bound to the originating administrator session below.
    public static function callback(): void {
        self::guard();
        try {
            $state = isset($_GET['state']) && is_string($_GET['state']) ? sanitize_text_field(wp_unslash($_GET['state'])) : '';
            $pending = self::consume_authorization($state);
            if (isset($_GET['error']) && sanitize_text_field(wp_unslash($_GET['error'])) !== '') { throw new RuntimeException(esc_html__('Connection cancelled. You can try again.', 'inth-com')); }
            $issuer = isset($_GET['iss']) && is_string($_GET['iss']) ? sanitize_url(wp_unslash($_GET['iss'])) : '';
            if ($issuer !== self::base() . '/api/auth') { throw new RuntimeException(esc_html__('The connection issuer did not match Inth. Restart from WordPress.', 'inth-com')); }
            $code = isset($_GET['code']) && is_string($_GET['code']) ? sanitize_text_field(wp_unslash($_GET['code'])) : '';
            if ($code === '' || strlen($code) > 2048) { throw new RuntimeException(esc_html__('No valid authorization code was returned.', 'inth-com')); }
            $tokens = self::exchange(array('grant_type' => 'authorization_code', 'code' => $code, 'client_id' => $pending['client_id'], 'redirect_uri' => $pending['redirect'], 'code_verifier' => $pending['verifier']));
            $config = self::request('/api/wordpress/configuration', array('headers' => self::headers($tokens)));
            self::validate_configuration($config);
            $previous_revoked = self::replace_connection($tokens, $config);
            if (!$previous_revoked) { self::finish(__('Connected to Inth. Cleanup of a previous connection is pending. Use Check connection to retry; contact Inth support if it keeps failing.', 'inth-com')); }
            self::finish(__('Connected to Inth. Review settings and enable the consent banner.', 'inth-com'));
        } catch (Throwable $error) { self::finish($error->getMessage(), true); }
    }

    // phpcs:enable WordPress.Security.NonceVerification.Recommended

    private static function configuration_project_url(array $config): ?string {
        $url = !empty($config['projectUrl']) ? $config['projectUrl'] : ($config['backendUrl'] ?? null);
        return is_string($url) && self::https_url($url) ? rtrim($url, '/') : null;
    }

    private static function validate_configuration(array $config): void {
        foreach (array('projectId', 'projectName', 'siteUrl', 'dashboardUrl') as $key) {
            if (!isset($config[$key]) || !is_string($config[$key]) || $config[$key] === '') { throw new RuntimeException(esc_html__('Inth returned incomplete project settings.', 'inth-com')); }
        }
        if (self::configuration_project_url($config) === null || $config['siteUrl'] !== self::site_url() || !self::https_url($config['dashboardUrl']) || wp_parse_url($config['dashboardUrl'], PHP_URL_HOST) !== wp_parse_url(self::base(), PHP_URL_HOST)) { throw new RuntimeException(esc_html__('The returned configuration does not match this website.', 'inth-com')); }
    }

    private static function save_configuration(array $config): void {
        self::validate_configuration($config);
        self::update_settings(static function () use ($config): void {
            $settings = self::settings();
            $settings['configuration'] = $config;
            update_option(self::SETTINGS, $settings, false);
        });
    }

    public static function refresh(): void {
        self::guard('inth_consent_refresh');
        try {
            $tokens = self::update_connection(static function (): array {
                $tokens = self::retry_revocations(self::tokens());
                self::store_tokens($tokens);
                $tokens = self::refresh_credentials();
                self::save_configuration(self::request('/api/wordpress/configuration', array('headers' => self::headers($tokens))));
                return $tokens;
            });
            if (!empty($tokens['pending_revocations'])) { self::finish(__('Connection checked, but cleanup of a previous connection is still pending. Try again or contact Inth support.', 'inth-com')); }
            self::finish(__('Connection checked and project settings updated. Purge your page cache if the project address changed.', 'inth-com'));
        } catch (Throwable $error) { self::finish($error->getMessage(), true); }
    }

    // phpcs:disable WordPress.Security.NonceVerification.Missing -- Every form handler checks its nonce before it reads the request with these two methods.

    /**
     * Reads the named form fields from the request as sanitized text.
     * A field that is absent, or is not a string, is left out.
     */
    private static function posted(array $names): array {
        $input = array();
        foreach ($names as $name) {
            if (isset($_POST[$name]) && is_string($_POST[$name])) { $input[$name] = sanitize_text_field(wp_unslash($_POST[$name])); }
        }
        return $input;
    }

    /**
     * Reads the integration form from the request. Only the chosen tool's own
     * fields are read: URL fields are sanitized as URLs and all others as text,
     * so nothing unsanitized reaches validation, the options or the draft.
     */
    private static function posted_integration(): array {
        $input = self::posted(array('vendor', 'enabled', 'tracker_confirmed'));
        $input['values'] = array();
        foreach (Inth_Consent_Integrations::catalogue()[$input['vendor'] ?? '']['fields'] ?? array() as $field) {
            $name = $field['name'];
            if (!isset($_POST['values'][$name]) || !is_string($_POST['values'][$name])) { continue; }
            $input['values'][$name] = ($field['format'] ?? '') === 'url' ? sanitize_url(wp_unslash($_POST['values'][$name])) : sanitize_text_field(wp_unslash($_POST['values'][$name]));
        }
        return $input;
    }

    // phpcs:enable WordPress.Security.NonceVerification.Missing

    public static function save(): void {
        self::guard();
        check_admin_referer('inth_consent_save');
        try {
            self::save_settings(self::posted(array('ga4', 'tracker_confirmed', 'enabled', 'footer_link_present', 'footer_link', 'show_credit_link')));
        } catch (Throwable $error) { self::finish($error->getMessage(), true, array(), self::settings_url()); }
        self::finish(__('Settings saved. Purge your page cache and test consent on your website.', 'inth-com'), false, array(), self::settings_url());
    }

    /** Serialize option writes so separate administrator forms cannot lose each other's settings. */
    private static function update_settings(callable $update) {
        return self::locked_update(self::SETTINGS, 'inth_consent_settings_lock', __('A settings update is in progress. Try again.', 'inth-com'), $update);
    }

    private static function persist_settings(array $settings, array $integrations): void {
        $settings['integrations'] = array_values($integrations);
        // A rollback to the GA4-only plugin must not reactivate a disabled row.
        $settings['ga4'] = '';
        foreach ($integrations as $row) {
            if (Inth_Consent_Integrations::is_legacy_ga4($row) && $row['enabled']) { $settings['ga4'] = $row['values']['id']; }
        }
        update_option(self::SETTINGS, $settings, false);
    }

    private static function save_settings(array $input): void {
        self::update_settings(static function () use ($input): void {
            $settings = self::settings();
            if (empty($settings['configuration'])) { throw new RuntimeException(esc_html__('Connect to Inth before enabling the banner.', 'inth-com')); }
            $integrations = Inth_Consent_Integrations::read($settings);
            // Older settings forms may still be open during a plugin upgrade.
            if (array_key_exists('ga4', $input)) {
                if (!is_string($input['ga4'])) { throw new RuntimeException(esc_html__('Enter a valid GA4 measurement ID.', 'inth-com')); }
                $id = strtoupper(trim($input['ga4']));
                if ($id !== '' && !preg_match('/^G-[A-Z0-9]{4,20}$/D', $id)) { throw new RuntimeException(esc_html__('Enter a valid GA4 measurement ID.', 'inth-com')); }
                $previous = null;
                foreach ($integrations as $row) { if ($row['vendor'] === 'gtag') { $previous = $row; } }
                if ($id !== '') {
                    $next = Inth_Consent_Integrations::validate('gtag', array('id' => $id), true);
                    if ((!$previous || $previous['values']['id'] !== $id) && !Inth_Consent_Integrations::boolean($input['tracker_confirmed'] ?? null)) { throw new RuntimeException(esc_html__('Confirm that you disabled the previous GA4 installation.', 'inth-com')); }
                }
                $integrations = array_values(array_filter($integrations, static fn(array $row): bool => $row['vendor'] !== 'gtag'));
                if ($id !== '') { $integrations[] = $next; }
            }
            $settings['enabled'] = Inth_Consent_Integrations::boolean($input['enabled'] ?? null);
            $settings['footer_link'] = array_key_exists('footer_link_present', $input)
                ? Inth_Consent_Integrations::boolean($input['footer_link'] ?? null)
                : ($settings['footer_link'] ?? true);
            $settings['show_credit_link'] = Inth_Consent_Integrations::boolean($input['show_credit_link'] ?? null);
            self::persist_settings($settings, $integrations);
        });
    }

    public static function save_integration(): void {
        self::guard();
        check_admin_referer('inth_consent_save_integration');
        $input = self::posted_integration();
        try { $row = self::save_integration_settings($input); }
        catch (Throwable $error) {
            $errors = $error instanceof Inth_Consent_Integration_Error ? $error->errors : array('form' => $error->getMessage());
            Inth_Consent_Integrations::remember_draft($input, $errors);
            $vendor = is_string($input['vendor'] ?? null) ? $input['vendor'] : '';
            $redirect = isset(Inth_Consent_Integrations::catalogue()[$vendor]) ? self::integrations_url(array('integration' => $vendor)) : self::integrations_url();
            self::finish(__('Review this integration and try again.', 'inth-com'), true, array(), $redirect);
        }
        $vendor = Inth_Consent_Integrations::catalogue()[$row['vendor']];
        /* translators: %s: Integration name, such as Google Analytics 4. */
        self::finish(sprintf(__('%s saved. Purge your page cache, then test consent in a private window.', 'inth-com'), $vendor['label']), false, array(), self::integrations_url(array('focus-integration' => $row['vendor'])));
    }

    private static function save_integration_settings(array $input): array {
        return self::update_settings(static function () use ($input): array {
            $settings = self::settings();
            if (empty($settings['configuration'])) { throw new RuntimeException(esc_html__('Connect to Inth before adding an integration.', 'inth-com')); }
            $allowed = array('action', '_wpnonce', '_wp_http_referer', 'submit', 'vendor', 'values', 'enabled', 'tracker_confirmed');
            if (array_diff(array_keys($input), $allowed) || !is_string($input['vendor'] ?? null) || !is_array($input['values'] ?? array())) { throw new RuntimeException(esc_html__('This integration contains unsupported settings.', 'inth-com')); }
            $next = Inth_Consent_Integrations::validate($input['vendor'], $input['values'] ?? array(), Inth_Consent_Integrations::boolean($input['enabled'] ?? null));
            $integrations = Inth_Consent_Integrations::read($settings);
            $previous = null;
            foreach ($integrations as $index => $row) { if ($row['vendor'] === $next['vendor']) { $previous = $row; $previous_index = $index; break; } }
            if ((!$previous || Inth_Consent_Integrations::fingerprint($next) !== Inth_Consent_Integrations::fingerprint($previous)) && !Inth_Consent_Integrations::boolean($input['tracker_confirmed'] ?? null)) {
                $vendor = Inth_Consent_Integrations::catalogue()[$next['vendor']];
                $confirmation_error = ($vendor['role'] ?? '') === 'consent-sync' ? __('Confirm that these purposes are configured in your existing consent platform.', 'inth-com') : __('Confirm that you removed the previous installation of this tool.', 'inth-com');
                // phpcs:ignore WordPress.Security.EscapeOutput.ExceptionNotEscaped -- The structured field error is escaped when rendered by the admin UI.
                throw new Inth_Consent_Integration_Error(array('tracker_confirmed' => $confirmation_error));
            }
            if ($previous) { $integrations[$previous_index] = $next; }
            else { $integrations[] = $next; }
            self::persist_settings($settings, $integrations);
            return $next;
        });
    }

    public static function remove_integration(): void {
        self::guard();
        check_admin_referer('inth_consent_remove_integration');
        try {
            $vendor = self::posted(array('vendor'))['vendor'] ?? '';
            if (!preg_match('/^[A-Za-z][A-Za-z0-9-]{0,63}$/D', $vendor)) { throw new RuntimeException(esc_html__('Choose a listed integration.', 'inth-com')); }
            $token = self::remove_integration_settings($vendor);
        } catch (Throwable $error) { self::finish($error->getMessage(), true, array(), self::integrations_url()); }
        /* translators: %s: Integration name, such as Google Analytics 4. */
        self::finish(sprintf(__('%s removed. It stops loading once your page cache is purged.', 'inth-com'), Inth_Consent_Integrations::catalogue()[$vendor]['label']), false, array('undo' => $token, 'vendor' => $vendor), self::integrations_url());
    }

    private static function remove_integration_settings(string $vendor): string {
        return self::update_settings(static function () use ($vendor): string {
            $settings = self::settings();
            $integrations = Inth_Consent_Integrations::read($settings);
            foreach ($integrations as $index => $row) {
                if ($row['vendor'] !== $vendor) { continue; }
                $token = self::base64url(random_bytes(24));
                set_transient('inth_consent_undo_' . hash('sha256', $token), array('user' => get_current_user_id(), 'session' => hash('sha256', wp_get_session_token()), 'integration' => $row, 'index' => $index), 5 * MINUTE_IN_SECONDS);
                array_splice($integrations, $index, 1);
                self::persist_settings($settings, $integrations);
                return $token;
            }
            throw new RuntimeException(esc_html__('This integration is no longer saved.', 'inth-com'));
        });
    }

    public static function undo_integration(): void {
        self::guard();
        check_admin_referer('inth_consent_undo_integration');
        try {
            $token = self::posted(array('undo'))['undo'] ?? '';
            if (!preg_match('/^[A-Za-z0-9_-]{32}$/D', $token)) { throw new RuntimeException(esc_html__('Undo expired. Add this integration again.', 'inth-com')); }
            $row = self::restore_integration_settings($token);
        } catch (Throwable $error) { self::finish($error->getMessage(), true, array(), self::integrations_url()); }
        /* translators: %s: Integration name, such as Google Analytics 4. */
        self::finish(sprintf(__('%s restored. Purge your page cache and test consent.', 'inth-com'), Inth_Consent_Integrations::catalogue()[$row['vendor']]['label']), false, array(), self::integrations_url(array('focus-integration' => $row['vendor'])));
    }

    private static function restore_integration_settings(string $token): array {
        return self::update_settings(static function () use ($token): array {
            if (!preg_match('/^[A-Za-z0-9_-]{32}$/D', $token)) { throw new RuntimeException(esc_html__('Undo expired. Add this integration again.', 'inth-com')); }
            $key = 'inth_consent_undo_' . hash('sha256', $token);
            $undo = get_transient($key);
            if (!is_array($undo) || $undo['user'] !== get_current_user_id() || !hash_equals($undo['session'], hash('sha256', wp_get_session_token()))) { throw new RuntimeException(esc_html__('Undo expired. Add this integration again.', 'inth-com')); }
            $row = Inth_Consent_Integrations::validate($undo['integration']['vendor'], $undo['integration']['values'], $undo['integration']['enabled']);
            $settings = self::settings();
            $integrations = Inth_Consent_Integrations::read($settings);
            foreach ($integrations as $saved) { if ($saved['vendor'] === $row['vendor']) { throw new RuntimeException(esc_html__('This tool has already been added. Undo would overwrite its current settings.', 'inth-com')); } }
            array_splice($integrations, min($undo['index'], count($integrations)), 0, array($row));
            self::persist_settings($settings, $integrations);
            delete_transient($key);
            return $row;
        });
    }

    /** Removal clears local secrets even when the service cannot be reached. */
    public static function uninstall(): void {
        if (!defined('WP_UNINSTALL_PLUGIN')) { return; }
        $tokens = self::tokens();
        $grants = $tokens['pending_revocations'] ?? array();
        if (!empty($tokens['client_id'])) { $grants[] = $tokens; }
        foreach ($grants as $grant) {
            try { self::revoke($grant); }
            catch (Throwable $error) { /* Disconnect before removal to verify server-side revocation. */ }
        }
        delete_option(self::TOKENS);
        delete_option(self::SETTINGS);
        delete_option('inth_consent_refresh_lock');
        delete_option('inth_consent_settings_lock');
    }

    public static function disconnect(): void {
        self::guard('inth_consent_disconnect');
        try {
            self::update_connection(static function (): void {
                $tokens = self::retry_revocations(self::tokens());
                self::store_tokens($tokens);
                self::revoke($tokens);
                if (!empty($tokens['pending_revocations'])) { throw new RuntimeException(esc_html__('Current connection revoked. Cleanup of an earlier connection is still pending. Retry Disconnect account or contact Inth support.', 'inth-com')); }
                delete_option(self::TOKENS);
            });
            self::finish(__('Connection revoked. The saved banner and consent controls remain active. Disable them separately only after replacing consent management.', 'inth-com'), false, array(), self::settings_url());
        } catch (Throwable $error) { self::finish($error->getMessage(), true, array(), self::settings_url()); }
    }

    /** Admin pages in menu order: slug => [app page, tab label]. */
    private static function pages(): array {
        return array(
            self::PAGE => array('dashboard', __('Dashboard', 'inth-com')),
            self::SETTINGS_PAGE => array('settings', __('Settings', 'inth-com')),
            self::INTEGRATIONS_PAGE => array('integrations', __('Integrations', 'inth-com')),
        );
    }

    /** Values the server checks, without PHP-only patterns. */
    private static function client_catalogue(): array {
        $catalogue = array();
        foreach (Inth_Consent_Integrations::catalogue() as $key => $vendor) {
            $vendor['fields'] = array_map(static function (array $field): array { unset($field['pattern']); return $field; }, $vendor['fields']);
            $catalogue[$key] = array_intersect_key($vendor, array_flip(array('key', 'label', 'hint', 'category', 'role', 'loadNote', 'fields')));
        }
        return $catalogue;
    }

    /** Which integration view the URL opens. Writes always use admin-post nonces. */
    private static function requested_view(): array {
        // phpcs:disable WordPress.Security.NonceVerification.Recommended -- These query parameters only select a view.
        $read = static fn(string $key): string => isset($_GET[$key]) && is_string($_GET[$key]) ? sanitize_text_field(wp_unslash($_GET[$key])) : '';
        $catalogue = Inth_Consent_Integrations::catalogue();
        $editing = $read('integration');
        $focus = $read('focus-integration');
        $view = array(
            'editing' => isset($catalogue[$editing]) ? $editing : '',
            'picking' => $read('add-integration') === '1',
            'focus' => $focus === 'add' || isset($catalogue[$focus]) ? $focus : '',
        );
        // phpcs:enable WordPress.Security.NonceVerification.Recommended
        if ($view['editing'] !== '') { $view['picking'] = false; }
        return $view;
    }

    /**
     * Everything one admin page shows. The one-time notice and integration draft
     * are consumed here, so each appears once per administrator session.
     */
    public static function admin_data(string $page): array {
        $settings = self::settings();
        $config = $settings['configuration'] ?? null;
        $notice_key = self::notice_key();
        $notice = get_transient($notice_key);
        if (is_array($notice)) { delete_transient($notice_key); }
        $nonces = array();
        foreach (array('connect', 'refresh', 'disconnect', 'save', 'save_integration', 'remove_integration', 'undo_integration') as $action) {
            $nonces[$action] = wp_create_nonce('inth_consent_' . $action);
        }
        $integrations = Inth_Consent_Integrations::read($settings);
        return array(
            'page' => $page,
            'urls' => array(
                'adminPost' => admin_url('admin-post.php'),
                'dashboard' => self::admin_url(),
                'settings' => self::settings_url(),
                'integrations' => self::integrations_url(),
                'home' => home_url('/'),
            ),
            'nonces' => $nonces,
            'notice' => is_array($notice) ? array_filter(array(
                'message' => (string) ($notice['message'] ?? ''),
                'error' => !empty($notice['error']),
                'undo' => is_string($notice['undo'] ?? null) ? $notice['undo'] : null,
            ), static fn($value): bool => $value !== null) : null,
            'project' => is_array($config) ? array('siteUrl' => $config['siteUrl'], 'projectName' => $config['projectName']) : null,
            'currentSiteUrl' => self::site_url(),
            'siteChanged' => is_array($config) && $config['siteUrl'] !== self::site_url(),
            'connected' => !empty(self::tokens()),
            'settings' => array(
                'enabled' => !empty($settings['enabled']),
                'footerLink' => !array_key_exists('footer_link', $settings) || !empty($settings['footer_link']),
                'showCreditLink' => !empty($settings['show_credit_link']),
            ),
            'integrations' => $integrations,
            'catalogue' => $page === 'settings' ? new stdClass() : self::client_catalogue(),
            'view' => self::requested_view(),
            'draft' => $page === 'integrations' ? Inth_Consent_Integrations::draft() : null,
        );
    }

    /** Server-rendered top bar, then the root the React admin app renders into. */
    private static function render_page(string $slug): void {
        self::guard();
        [$page, $page_label] = self::pages()[$slug];
        $config = self::settings()['configuration'] ?? null;
        wp_add_inline_script('inth-consent-admin', 'window.inthConsentAdmin = ' . wp_json_encode(self::admin_data($page)) . ';', 'before');
        echo '<div class="wrap inth-consent-admin"><header class="inth-topbar"><div class="inth-topbar-inner">';
        echo '<h1 class="inth-wordmark"><img class="inth-brand-logo" src="' . esc_url(plugins_url('../assets/inth-wordmark.svg', __FILE__)) . '" alt="" width="53" height="18"><span class="screen-reader-text">' . esc_html(sprintf(/* translators: %s: Admin page name, such as Settings. */ __('Inth %s', 'inth-com'), $page_label)) . '</span></h1>';
        echo '<nav class="inth-tabs" aria-label="' . esc_attr__('Inth pages', 'inth-com') . '">';
        foreach (self::pages() as $tab => [, $label]) {
            echo '<a href="' . esc_url(admin_url('admin.php?page=' . $tab)) . '"' . ($tab === $slug ? ' aria-current="page"' : '') . '>' . esc_html($label) . '</a>';
        }
        echo '</nav>';
        if (is_array($config) && !empty($config['dashboardUrl'])) {
            echo '<div class="inth-topbar-actions"><span class="inth-topbar-project">' . esc_html($config['projectName'] ?? '') . '</span>';
            echo '<a class="components-button is-tertiary is-compact inth-topbar-link" href="' . esc_url($config['dashboardUrl']) . '" target="_blank" rel="noopener noreferrer">' . esc_html__('Open in Inth', 'inth-com') . '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M19.5 4.5h-7V6h4.44l-5.97 5.97 1.06 1.06L18 7.06v4.44h1.5v-7Zm-13 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3H17v3a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h3V5.5h-3Z"/></svg><span class="screen-reader-text">' . esc_html__('(opens in a new tab)', 'inth-com') . '</span></a></div>';
        }
        echo '</div></header><hr class="wp-header-end">';
        echo '<div id="inth-consent-admin-app" class="inth-page"><noscript><p>' . esc_html__('Turn on JavaScript to manage Inth in WordPress.', 'inth-com') . '</p></noscript></div></div>';
    }

    public static function render(): void { self::render_page(self::PAGE); }

    public static function render_settings(): void { self::render_page(self::SETTINGS_PAGE); }

    public static function render_integrations(): void { self::render_page(self::INTEGRATIONS_PAGE); }

    public static function frontend(): void {
        $settings = self::settings();
        $configuration = $settings['configuration'] ?? null;
        if (is_admin() || empty($settings['enabled']) || !is_array($configuration) || ($configuration['siteUrl'] ?? '') !== self::site_url()) { return; }
        $project_url = self::configuration_project_url($configuration);
        if ($project_url === null) { return; }
        $integrations = Inth_Consent_Integrations::active($settings);
        $has_integrations = !empty($integrations);
        $config_handle = $has_integrations ? 'inth-consent-integrations' : 'inth-consent-runtime';
        if ($has_integrations) { wp_enqueue_script('inth-consent-integrations', plugins_url('../assets/integrations.js', __FILE__), array(), self::VERSION, array('strategy' => 'defer', 'in_footer' => false)); }
        wp_enqueue_script('inth-consent-runtime', plugins_url('../assets/inth.js', __FILE__), $has_integrations ? array('inth-consent-integrations') : array(), self::VERSION, array('strategy' => 'defer', 'in_footer' => false));
        $categories = array('necessary');
        $catalogue = Inth_Consent_Integrations::catalogue();
        foreach ($integrations as $row) {
            $vendor = $catalogue[$row['vendor']];
            $requirements = Inth_Consent_Integrations::used_categories($vendor, $row['values']);
            foreach ($requirements as $category) {
                if (!in_array($category, $categories, true)) { $categories[] = $category; }
            }
        }
        $config = array(
            'projectUrl' => $project_url,
            'consentCategories' => $categories,
            'reloadOnConsentRevoked' => true,
            'remoteScripts' => false,
            'webMCP' => false,
        );
        $inline = 'window.inth=window.inth||[];window.inth.push(["config",' . wp_json_encode($config) . ']);';
        // WordPress.org Guideline 10: hide external credit links on the public site unless the admin opted in.
        // Removes matching anchors in the open shadow root (works under strict nonce-based CSPs without style-src unsafe-inline)
        // and also injects a nonced stylesheet when a CSP nonce is available.
        if (empty($settings['show_credit_link'])) {
            $inline .= '(function(){var q="a[href^=\\"https://inth.com\\"],a[href^=\\"https://c15t.com\\"]",n=document.currentScript&&document.currentScript.nonce,o=null;function c(r){r.querySelectorAll(q).forEach(function(a){a.hidden=true;a.remove()})}function p(){var h=document.querySelector("[data-inth-ui]");if(!h||!h.shadowRoot)return;var r=h.shadowRoot;c(r);if(!r.querySelector("[data-inth-wp-nobrand]")){var e=document.createElement("style");e.setAttribute("data-inth-wp-nobrand","1");if(n)e.nonce=n;e.textContent=q+"{display:none!important}";r.appendChild(e)}if(!o){o=new MutationObserver(function(){c(r)});o.observe(r,{childList:true,subtree:true})}}new MutationObserver(p).observe(document.documentElement,{childList:true,subtree:true});p()})();';
        }
        if ($has_integrations) { $inline .= 'window.inthConsentIntegrations=' . wp_json_encode($integrations) . ';'; }
        wp_add_inline_script($config_handle, $inline, 'before');
    }

    /** Optional footer link so visitors can reopen preferences on any theme. */
    public static function footer_link(): void {
        $settings = self::settings();
        $configuration = $settings['configuration'] ?? null;
        if (is_admin() || empty($settings['enabled']) || !is_array($configuration) || ($configuration['siteUrl'] ?? '') !== self::site_url()) { return; }
        if (self::configuration_project_url($configuration) === null) { return; }
        if (array_key_exists('footer_link', $settings) && empty($settings['footer_link'])) { return; }
        echo '<p class="inth-privacy-footer" style="margin:12px auto;text-align:center;font-size:13px;"><a href="#inth-preferences">' . esc_html__('Privacy settings', 'inth-com') . '</a></p>';
    }

    /** Preserve WordPress nonce filters while marking service assets for optimizers. */
    public static function script_attributes(string $tag, string $handle): string {
        if (!in_array($handle, array('inth-consent-runtime', 'inth-consent-integrations'), true)) { return $tag; }
        $html = new WP_HTML_Tag_Processor($tag);
        while ($html->next_tag('script')) {
            if ($html->get_attribute('id') === $handle . '-js') { break; }
        }
        if ($html->get_attribute('id') !== $handle . '-js') { return $tag; }
        $html->set_attribute('data-no-optimize', '1');
        $html->set_attribute('data-noptimize', '1');
        $html->set_attribute('data-cfasync', 'false');
        if ($handle === 'inth-consent-runtime') {
            $configuration = self::settings()['configuration'] ?? null;
            $project_url = is_array($configuration) ? self::configuration_project_url($configuration) : null;
            if ($project_url !== null) {
                $html->set_attribute('data-project-url', $project_url);
            }
            $html->set_attribute('data-remote-scripts', 'false');
            $html->set_attribute('data-webmcp', 'false');
        }
        return $html->get_updated_html();
    }
}
