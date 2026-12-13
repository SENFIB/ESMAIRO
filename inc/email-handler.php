<?php
/**
 * Persian email-only request handler for WordPress:
 *  - Sends directly to the hidden owner email (default efmfib.1373@gmail.com) via wp_mail()
 *  - NEVER exposes the recipient address anywhere on the site
 *  - Strictly enforces a maximum of 1 email per 24 hours per IP address AND per sender email
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function esmairo_client_ip_hash() {
    $ip = ! empty( $_SERVER['HTTP_CF_CONNECTING_IP'] )
        ? sanitize_text_field( wp_unslash( $_SERVER['HTTP_CF_CONNECTING_IP'] ) )
        : ( ! empty( $_SERVER['HTTP_X_FORWARDED_FOR'] )
            ? sanitize_text_field( wp_unslash( explode( ',', $_SERVER['HTTP_X_FORWARDED_FOR'] )[0] ) )
            : sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1' ) ) );
    return hash( 'sha256', 'esmairo_rl_' . trim( $ip ) );
}

function esmairo_ajax_send_email() {
    check_ajax_referer( 'esmairo_email_nonce', 'nonce' );

    // Honeypot check
    if ( ! empty( $_POST['website'] ) ) {
        wp_send_json_success( array( 'message' => 'ایمیل شما با موفقیت ثبت و ارسال شد.' ) );
    }

    $email = isset( $_POST['email'] ) ? strtolower( sanitize_email( wp_unslash( $_POST['email'] ) ) ) : '';
    if ( ! is_email( $email ) ) {
        wp_send_json_error( array( 'code' => 'invalid_email', 'message' => 'لطفاً یک آدرس ایمیل معتبر وارد کنید.' ), 422 );
    }

    $ip_key    = 'esm_rl_ip_' . substr( esmairo_client_ip_hash(), 0, 24 );
    $email_key = 'esm_rl_em_' . substr( hash( 'sha256', $email ), 0, 24 );

    if ( get_transient( $ip_key ) || get_transient( $email_key ) ) {
        wp_send_json_error(
            array(
                'code'    => 'rate_limited',
                'message' => 'شما در ۲۴ ساعت گذشته یک بار ایمیل ارسال کرده‌اید. لطفاً پس از ۲۴ ساعت دوباره تلاش کنید.',
            ),
            429
        );
    }

    $raw_slugs = isset( $_POST['slugs'] ) ? sanitize_text_field( wp_unslash( $_POST['slugs'] ) ) : '';
    $slugs     = array_filter( array_map( 'sanitize_key', explode( ',', $raw_slugs ) ) );
    $names     = array();
    foreach ( $slugs as $slug ) {
        $tpl = esmairo_find_template( $slug );
        if ( $tpl ) {
            $names[] = $tpl['name'] . ' (' . number_format( (int) $tpl['priceToman'] ) . ' Toman)';
        }
    }

    $items_text = empty( $names ) ? 'درخواست عمومی از سایت' : implode( ' | ', $names );
    $recipient  = esmairo_get_hidden_recipient_email();
    $subject    = 'درخواست جدید از سایت ESMAIRO - ' . $email;
    $body       = "یک ایمیل جدید از سایت ESMAIRO ثبت شد:\n\n"
                . "ایمیل کاربر: {$email}\n"
                . "محصولات انتخاب‌شده: {$items_text}\n"
                . 'زمان: ' . current_time( 'mysql' ) . "\n";
    $headers    = array(
        'Content-Type: text/plain; charset=UTF-8',
        'Reply-To: ' . $email,
    );

    // Send silently via WordPress wp_mail() to the hidden recipient
    wp_mail( $recipient, $subject, $body, $headers );

    // Lock both IP and sender email for 24 hours
    set_transient( $ip_key, 1, DAY_IN_SECONDS );
    set_transient( $email_key, 1, DAY_IN_SECONDS );

    // Store in admin log (keep latest 200 entries)
    $log = get_option( 'esmairo_email_log', array() );
    if ( ! is_array( $log ) ) {
        $log = array();
    }
    $log[] = array(
        'email' => $email,
        'items' => $items_text,
        'time'  => current_time( 'mysql' ),
    );
    if ( count( $log ) > 200 ) {
        $log = array_slice( $log, -200 );
    }
    update_option( 'esmairo_email_log', $log );

    wp_send_json_success( array( 'message' => 'ایمیل شما با موفقیت ارسال شد.' ) );
}

add_action( 'wp_ajax_esmairo_send_email', 'esmairo_ajax_send_email' );
add_action( 'wp_ajax_nopriv_esmairo_send_email', 'esmairo_ajax_send_email' );
