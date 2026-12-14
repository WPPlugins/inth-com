<?php
/**
 * Plugin Name: Inth: Cookie Consent Banner
 * Description: Add a cookie consent banner, save visitor choices in Inth, and load configured analytics and ad tools only after explicit opt-in.
 * Version: 1.0.1
 * Requires at least: 6.5
 * Requires PHP: 8.1
 * Author: Inth
 * Author URI: https://inth.com
 * License: GPL-3.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: inth-com
 */

if (!defined('ABSPATH')) { exit; }

// Releases before WordPress.org used the inth-consent folder. When that copy
// is still active, it already declared the classes, so stay inactive and ask
// the administrator to delete it. Deleting it revokes its Inth connection and
// removes the shared settings, so the administrator reconnects here afterwards.
if (class_exists('Inth_Consent', false)) {
    add_action('admin_notices', static function (): void {
        if (!current_user_can('activate_plugins')) { return; }
        echo '<div class="notice notice-error"><p>' . esc_html__('Another copy of Inth: Cookie Consent Banner is active from the inth-consent folder. Deactivate and delete that copy in Plugins, then connect your Inth account again in Inth > Settings.', 'inth-com') . '</p></div>';
    });
    return;
}

require_once __DIR__ . '/includes/class-inth-consent.php';
Inth_Consent::register();
