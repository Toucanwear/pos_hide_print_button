odoo.define('pos_hide_print_button.HidePrintButton', function (require) {
    'use strict';

    const Registries = require('point_of_sale.Registries');
    const ReceiptScreen = require('point_of_sale.ReceiptScreen');
    const ReprintReceiptScreen = require('point_of_sale.ReprintReceiptScreen');

    function disablePrintButton() {
        const printBtn = document.querySelector('.button.print');
        if (printBtn) {
            printBtn.style.backgroundColor = 'red';
            printBtn.textContent = 'Not valid';
            printBtn.style.pointerEvents = 'none'; // يمنع النقر
        }
    }


    const ReprintReceiptScreenInherit = (ReprintReceiptScreen) =>
        class extends ReprintReceiptScreen {
            mounted() {
                super.mounted();
                disablePrintButton();
            }

            async printReceipt() {
                this.showPopup('ErrorPopup', {
                    title: this.env._t('Not valid'),
                    body: this.env._t('Printing is disabled for this order.'),
                });
            }
        };

    Registries.Component.extend(ReprintReceiptScreen, ReprintReceiptScreenInherit);

    return {
        ReprintReceiptScreenInherit,
    };
});
