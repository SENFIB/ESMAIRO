<?php
/**
 * Native graphical Elementor widgets for ESMAIRO (no shortcodes).
 * Loaded automatically when Elementor is active.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

add_action( 'elementor/elements/categories_registered', function ( $elements_manager ) {
    $elements_manager->add_category( 'esmairo', array(
        'title' => __( 'ESMAIRO', 'esmairo' ),
        'icon'  => 'fa fa-plug',
    ) );
} );

add_action( 'elementor/widgets/register', function ( $widgets_manager ) {
    if ( ! class_exists( '\Elementor\Widget_Base' ) ) {
        return;
    }

    class Esmairo_Hero_Widget extends \Elementor\Widget_Base {
        public function get_name() { return 'esmairo_hero'; }
        public function get_title() { return __( 'ESMAIRO Glass Hero', 'esmairo' ); }
        public function get_icon() { return 'eicon-banner'; }
        public function get_categories() { return array( 'esmairo' ); }

        protected function register_controls() {
            $this->start_controls_section( 'content', array( 'label' => __( 'Content', 'esmairo' ) ) );
            $this->add_control( 'badge', array( 'label' => __( 'Badge', 'esmairo' ), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'ESMAIRO' ) );
            $this->add_control( 'title', array( 'label' => __( 'Title', 'esmairo' ), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'ESMAIRO' ) );
            $this->add_control( 'subtitle', array( 'label' => __( 'Subtitle', 'esmairo' ), 'type' => \Elementor\Controls_Manager::TEXTAREA, 'default' => 'قالب · اپلیکیشن · اسکریپت' ) );
            $this->add_control( 'button_text', array( 'label' => __( 'Primary Button', 'esmairo' ), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __( 'مشاهده قالب‌ها', 'esmairo' ) ) );
            $this->add_control( 'button_url', array( 'label' => __( 'Primary Link', 'esmairo' ), 'type' => \Elementor\Controls_Manager::URL, 'default' => array( 'url' => '#' ) ) );
            $this->end_controls_section();
        }

        protected function render() {
            $s = $this->get_settings_for_display();
            $url = ! empty( $s['button_url']['url'] ) ? esc_url( $s['button_url']['url'] ) : '#';
            echo '<section class="esm-glass-strong esm-hero">';
            if ( ! empty( $s['badge'] ) ) {
                echo '<span class="esm-pill">' . esc_html( $s['badge'] ) . '</span>';
            }
            echo '<h1>' . esc_html( $s['title'] ) . '</h1>';
            echo '<p class="esm-muted">' . esc_html( $s['subtitle'] ) . '</p>';
            if ( ! empty( $s['button_text'] ) ) {
                echo '<div class="esm-actions"><a class="esm-btn" href="' . $url . '">' . esc_html( $s['button_text'] ) . '</a></div>';
            }
            echo '</section>';
        }
    }

    class Esmairo_Glass_Card_Widget extends \Elementor\Widget_Base {
        public function get_name() { return 'esmairo_card'; }
        public function get_title() { return __( 'ESMAIRO Glass Card', 'esmairo' ); }
        public function get_icon() { return 'eicon-info-box'; }
        public function get_categories() { return array( 'esmairo' ); }

        protected function register_controls() {
            $this->start_controls_section( 'content', array( 'label' => __( 'Card', 'esmairo' ) ) );
            $this->add_control( 'title', array( 'label' => __( 'Title', 'esmairo' ), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'ESMAIRO' ) );
            $this->add_control( 'text', array( 'label' => __( 'Description', 'esmairo' ), 'type' => \Elementor\Controls_Manager::TEXTAREA, 'default' => '' ) );
            $this->add_control( 'price', array( 'label' => __( 'Price Label', 'esmairo' ), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => '' ) );
            $this->add_control( 'link', array( 'label' => __( 'Link', 'esmairo' ), 'type' => \Elementor\Controls_Manager::URL, 'default' => array( 'url' => '' ) ) );
            $this->end_controls_section();
        }

        protected function render() {
            $s = $this->get_settings_for_display();
            echo '<div class="esm-glass esm-card">';
            echo '<h3>' . esc_html( $s['title'] ) . '</h3>';
            echo '<p class="esm-muted">' . esc_html( $s['text'] ) . '</p>';
            if ( ! empty( $s['price'] ) ) {
                echo '<p class="esm-accent" style="font-weight:800;white-space:nowrap">' . esc_html( $s['price'] ) . '</p>';
            }
            if ( ! empty( $s['link']['url'] ) ) {
                echo '<a class="esm-btn esm-btn-ghost" href="' . esc_url( $s['link']['url'] ) . '">' . esc_html__( 'مشاهده جزئیات', 'esmairo' ) . '</a>';
            }
            echo '</div>';
        }
    }

    $widgets_manager->register( new Esmairo_Hero_Widget() );
    $widgets_manager->register( new Esmairo_Glass_Card_Widget() );
} );
