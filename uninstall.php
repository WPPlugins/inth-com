<?php
/** Remove local settings and credentials only during WordPress plugin deletion. */
if (!defined('WP_UNINSTALL_PLUGIN')) { exit; }
require_once __DIR__ . '/includes/class-inth-consent.php';
Inth_Consent::uninstall();
