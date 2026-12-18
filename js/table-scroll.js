/**
 * @file
 * Text area variant "Scrolling table" (lbre-wysiwyg--table-scroll).
 *
 * Wraps each table in a scroll box so the header row can stay pinned with
 * position: sticky while wide, non-wrapping tables scroll sideways.
 * Styles: src/scss/components/field/_table-scroll.scss.
 *
 * The box is focusable and labelled so keyboard users can scroll it
 * (WCAG 2.1.1 / axe "scrollable-region-focusable").
 */
(function (Drupal, once) {
  'use strict';

  Drupal.behaviors.lbreTableScroll = {
    attach: function (context) {
      once('lbre-table-scroll', '.lbre-wysiwyg--table-scroll .su-wysiwyg-text table', context)
        .forEach(function (table) {
          var wrapper = document.createElement('div');
          var caption = table.querySelector('caption');
          var label = caption && caption.textContent.trim();

          wrapper.className = 'lbre-table-scroll';
          wrapper.tabIndex = 0;
          wrapper.setAttribute('role', 'region');
          wrapper.setAttribute('aria-label', label || Drupal.t('Scrollable table'));

          table.parentNode.insertBefore(wrapper, table);
          wrapper.appendChild(table);
        });
    }
  };
})(Drupal, once);
