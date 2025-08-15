# -*- coding: utf-8 -*-
{
    'name': 'POS Hide Print Receipt Button',
    'version': '1.0',
    'category': 'Point of Sale',
    'summary': 'Disables and styles the print receipt buttons in POS.',
    'description': """
This module disables the "Print Receipt" buttons in the POS Receipt and Reprint screens,
changes their appearance to indicate they are not valid.
    """,
    'author': 'Mahmoud Abdallah Said',
    'depends': ['point_of_sale'],
    'assets': {
        'point_of_sale.assets': [
            'pos_hide_print_button/static/src/js/overlay_print_button.js',
        ],
    },
    'installable': True,
    'application': False,
    'license': 'LGPL-3',
}
