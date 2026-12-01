/**
 * GarmentTrack — GitHub Pages Interactive Database UI
 * Mirrors the MySQL schema, sample data, views, constraints, and triggers from garmenttrack.sql
 * using browser localStorage so all View, Search, Sort, Insert, Modify, and Delete features work online.
 */
(function () {
    'use strict';

    const STORAGE_KEY = 'garmenttrack_db_v1';

    // =========================================================================
    // 1. SEED DATA (Exact match to garmenttrack.sql)
    // =========================================================================
    function createSeedDb() {
        return {
            buyer: [
                { buyer_id: 1, buyer_name: 'Nordic Fashion AB', country: 'Sweden', contact_person: 'Erik Lindqvist', email: 'erik.lindqvist@nordicfashion.example', phone: '+46-8-5551-2034' },
                { buyer_id: 2, buyer_name: 'Iberia Apparel S.L.', country: 'Spain', contact_person: 'Lucia Fernandez', email: 'lucia.f@iberiaapparel.example', phone: '+34-91-555-0172' },
                { buyer_id: 3, buyer_name: 'Liberty Retail Group', country: 'USA', contact_person: 'Michael Carter', email: 'm.carter@libertyretail.example', phone: '+1-212-555-0148' },
                { buyer_id: 4, buyer_name: 'Britannia Value Wear', country: 'UK', contact_person: 'Emily Thompson', email: 'emily.t@britanniavalue.example', phone: '+44-20-5550-0193' },
                { buyer_id: 5, buyer_name: 'Rhein Textil GmbH', country: 'Germany', contact_person: 'Hans Becker', email: 'hans.becker@rheintextil.example', phone: '+49-221-555-0166' }
            ],
            production_line: [
                { line_id: 1, line_name: 'Line-01', supervisor_name: 'Abdul Karim', no_of_workers: 45, daily_capacity: 1200 },
                { line_id: 2, line_name: 'Line-02', supervisor_name: 'Shahidul Islam', no_of_workers: 50, daily_capacity: 1400 },
                { line_id: 3, line_name: 'Line-03', supervisor_name: 'Nasima Akter', no_of_workers: 40, daily_capacity: 1000 },
                { line_id: 4, line_name: 'Line-04', supervisor_name: 'Rafiqul Hasan', no_of_workers: 55, daily_capacity: 1600 },
                { line_id: 5, line_name: 'Line-05', supervisor_name: 'Jesmin Begum', no_of_workers: 48, daily_capacity: 1300 }
            ],
            defect_type: [
                { defect_type_id: 1, defect_name: 'Broken Stitch', severity: 'Minor', description: 'Stitch thread is broken along the seam' },
                { defect_type_id: 2, defect_name: 'Skipped Stitch', severity: 'Minor', description: 'One or more stitches missing in a seam' },
                { defect_type_id: 3, defect_name: 'Open Seam', severity: 'Major', description: 'Seam has separated or is not fully joined' },
                { defect_type_id: 4, defect_name: 'Oil / Dirt Stain', severity: 'Major', description: 'Visible oil or dirt mark on the fabric' },
                { defect_type_id: 5, defect_name: 'Wrong Measurement', severity: 'Major', description: 'Garment size is outside the tolerance in the spec sheet' },
                { defect_type_id: 6, defect_name: 'Fabric Hole', severity: 'Critical', description: 'Hole or tear in the fabric' },
                { defect_type_id: 7, defect_name: 'Color Shading', severity: 'Major', description: 'Color difference between panels of the same garment' },
                { defect_type_id: 8, defect_name: 'Loose Thread', severity: 'Minor', description: 'Untrimmed or hanging thread on the garment' }
            ],
            orders: [
                { order_id: 1, buyer_id: 1, order_no: 'ORD-2026-001', order_date: '2026-08-15', shipment_date: '2026-11-10', total_quantity: 12000, status: 'Shipped' },
                { order_id: 2, buyer_id: 2, order_no: 'ORD-2026-002', order_date: '2026-09-10', shipment_date: '2026-12-05', total_quantity: 8000, status: 'Partially Shipped' },
                { order_id: 3, buyer_id: 3, order_no: 'ORD-2026-003', order_date: '2026-10-01', shipment_date: '2026-12-20', total_quantity: 15000, status: 'In Production' },
                { order_id: 4, buyer_id: 4, order_no: 'ORD-2026-004', order_date: '2026-10-15', shipment_date: '2026-12-10', total_quantity: 6000, status: 'In Production' },
                { order_id: 5, buyer_id: 5, order_no: 'ORD-2026-005', order_date: '2026-11-05', shipment_date: '2027-01-15', total_quantity: 10000, status: 'In Production' },
                { order_id: 6, buyer_id: 1, order_no: 'ORD-2026-006', order_date: '2026-11-15', shipment_date: '2027-02-10', total_quantity: 9000, status: 'Pending' }
            ],
            style: [
                { style_id: 1, order_id: 1, style_name: 'Basic Crew Neck T-Shirt', description: '100% cotton, 180 GSM, round neck, short sleeve', quantity: 7000, unit_price: 4.20 },
                { style_id: 2, order_id: 1, style_name: 'Classic Polo Shirt', description: 'Cotton pique polo with 2-button placket', quantity: 5000, unit_price: 6.50 },
                { style_id: 3, order_id: 2, style_name: 'Denim Jacket', description: "Men's washed denim jacket, button front", quantity: 5000, unit_price: 14.00 },
                { style_id: 4, order_id: 2, style_name: 'Slim Fit Jeans', description: "Women's stretch denim, 5-pocket slim fit", quantity: 3000, unit_price: 11.50 },
                { style_id: 5, order_id: 3, style_name: 'Kids Pullover Hoodie', description: 'Fleece hoodie with kangaroo pocket', quantity: 9000, unit_price: 7.80 },
                { style_id: 6, order_id: 3, style_name: 'Jogger Pants', description: 'Cotton-poly jogger with elastic cuff', quantity: 6000, unit_price: 6.90 },
                { style_id: 7, order_id: 4, style_name: 'Ladies Printed Blouse', description: 'Viscose blouse with all-over print', quantity: 6000, unit_price: 5.40 },
                { style_id: 8, order_id: 5, style_name: 'Cargo Shorts', description: 'Cotton twill cargo shorts, 6 pockets', quantity: 6000, unit_price: 6.10 },
                { style_id: 9, order_id: 5, style_name: 'Slim Polo Shirt', description: 'Slim fit polo with contrast collar', quantity: 4000, unit_price: 6.80 },
                { style_id: 10, order_id: 6, style_name: 'Fleece Sweatshirt', description: 'Brushed fleece crew neck sweatshirt', quantity: 9000, unit_price: 8.90 }
            ],
            line_assignment: [
                { assignment_id: 1, order_id: 1, line_id: 1, start_date: '2026-08-25', end_date: '2026-11-05', daily_target: 700 },
                { assignment_id: 2, order_id: 1, line_id: 2, start_date: '2026-08-25', end_date: '2026-11-05', daily_target: 800 },
                { assignment_id: 3, order_id: 2, line_id: 3, start_date: '2026-09-20', end_date: '2026-11-25', daily_target: 600 },
                { assignment_id: 4, order_id: 2, line_id: 4, start_date: '2026-09-20', end_date: '2026-11-25', daily_target: 700 },
                { assignment_id: 5, order_id: 3, line_id: 2, start_date: '2026-10-26', end_date: '2026-12-15', daily_target: 800 },
                { assignment_id: 6, order_id: 3, line_id: 5, start_date: '2026-10-10', end_date: '2026-12-15', daily_target: 700 },
                { assignment_id: 7, order_id: 4, line_id: 1, start_date: '2026-10-26', end_date: '2026-12-05', daily_target: 500 },
                { assignment_id: 8, order_id: 5, line_id: 4, start_date: '2026-11-10', end_date: '2027-01-10', daily_target: 600 },
                { assignment_id: 9, order_id: 5, line_id: 3, start_date: '2026-11-20', end_date: '2027-01-10', daily_target: 400 }
            ],
            production_log: [
                { log_id: 1, order_id: 1, line_id: 1, stage: 'Cutting', log_date: '2026-09-05', pieces_count: 5000, remarks: 'Cutting completed for Line-01 share' },
                { log_id: 2, order_id: 1, line_id: 2, stage: 'Cutting', log_date: '2026-09-06', pieces_count: 7000, remarks: 'Cutting completed for Line-02 share' },
                { log_id: 3, order_id: 1, line_id: 1, stage: 'Sewing', log_date: '2026-10-05', pieces_count: 5000, remarks: 'Sewing completed' },
                { log_id: 4, order_id: 1, line_id: 2, stage: 'Sewing', log_date: '2026-10-08', pieces_count: 7000, remarks: 'Sewing completed' },
                { log_id: 5, order_id: 1, line_id: 1, stage: 'Finishing', log_date: '2026-10-20', pieces_count: 5000, remarks: 'Pressing and trimming done' },
                { log_id: 6, order_id: 1, line_id: 2, stage: 'Finishing', log_date: '2026-10-22', pieces_count: 7000, remarks: 'Pressing and trimming done' },
                { log_id: 7, order_id: 1, line_id: 1, stage: 'Packing', log_date: '2026-10-30', pieces_count: 5000, remarks: 'Packed in cartons' },
                { log_id: 8, order_id: 1, line_id: 2, stage: 'Packing', log_date: '2026-11-01', pieces_count: 7000, remarks: 'Packed in cartons' },
                { log_id: 9, order_id: 2, line_id: 3, stage: 'Cutting', log_date: '2026-10-01', pieces_count: 3000, remarks: 'Denim cutting done' },
                { log_id: 10, order_id: 2, line_id: 4, stage: 'Cutting', log_date: '2026-10-02', pieces_count: 5000, remarks: 'Denim cutting done' },
                { log_id: 11, order_id: 2, line_id: 3, stage: 'Sewing', log_date: '2026-10-25', pieces_count: 3000, remarks: 'Sewing completed' },
                { log_id: 12, order_id: 2, line_id: 4, stage: 'Sewing', log_date: '2026-10-27', pieces_count: 5000, remarks: 'Sewing completed' },
                { log_id: 13, order_id: 2, line_id: 3, stage: 'Finishing', log_date: '2026-11-08', pieces_count: 3000, remarks: 'Washing and finishing done' },
                { log_id: 14, order_id: 2, line_id: 4, stage: 'Finishing', log_date: '2026-11-10', pieces_count: 5000, remarks: 'Washing and finishing done' },
                { log_id: 15, order_id: 2, line_id: 3, stage: 'Packing', log_date: '2026-11-15', pieces_count: 3000, remarks: 'Packed in cartons' },
                { log_id: 16, order_id: 2, line_id: 4, stage: 'Packing', log_date: '2026-11-18', pieces_count: 3000, remarks: 'Partial packing, remaining 2000 pending' },
                { log_id: 17, order_id: 3, line_id: 2, stage: 'Cutting', log_date: '2026-11-02', pieces_count: 8000, remarks: 'Cutting completed for Line-02 share' },
                { log_id: 18, order_id: 3, line_id: 5, stage: 'Cutting', log_date: '2026-11-03', pieces_count: 7000, remarks: 'Cutting completed for Line-05 share' },
                { log_id: 19, order_id: 3, line_id: 2, stage: 'Sewing', log_date: '2026-11-12', pieces_count: 4500, remarks: 'Sewing in progress' },
                { log_id: 20, order_id: 3, line_id: 5, stage: 'Sewing', log_date: '2026-11-14', pieces_count: 3500, remarks: 'Sewing in progress' },
                { log_id: 21, order_id: 3, line_id: 2, stage: 'Finishing', log_date: '2026-11-20', pieces_count: 2000, remarks: 'First batch finished' },
                { log_id: 22, order_id: 4, line_id: 1, stage: 'Cutting', log_date: '2026-10-30', pieces_count: 6000, remarks: 'Cutting completed' },
                { log_id: 23, order_id: 4, line_id: 1, stage: 'Sewing', log_date: '2026-11-10', pieces_count: 1500, remarks: 'Delay: print approval late' },
                { log_id: 24, order_id: 4, line_id: 1, stage: 'Sewing', log_date: '2026-11-22', pieces_count: 1300, remarks: 'Machine breakdown for 2 days' },
                { log_id: 25, order_id: 4, line_id: 1, stage: 'Finishing', log_date: '2026-11-22', pieces_count: 600, remarks: 'First batch finished' },
                { log_id: 26, order_id: 5, line_id: 4, stage: 'Cutting', log_date: '2026-11-18', pieces_count: 3000, remarks: 'Cutting started' },
                { log_id: 27, order_id: 5, line_id: 3, stage: 'Cutting', log_date: '2026-11-22', pieces_count: 1500, remarks: 'Cutting started' },
                { log_id: 28, order_id: 5, line_id: 4, stage: 'Sewing', log_date: '2026-11-23', pieces_count: 800, remarks: 'Sewing started' }
            ],
            quality_check: [
                { qc_id: 1, order_id: 1, line_id: 1, check_date: '2026-10-18', inspector_name: 'Anwar Hossain', inspected_qty: 500, passed_qty: 470, rejected_qty: 30 },
                { qc_id: 2, order_id: 1, line_id: 2, check_date: '2026-10-21', inspector_name: 'Anwar Hossain', inspected_qty: 600, passed_qty: 566, rejected_qty: 34 },
                { qc_id: 3, order_id: 1, line_id: 2, check_date: '2026-10-29', inspector_name: 'Kamrul Hasan', inspected_qty: 800, passed_qty: 768, rejected_qty: 32 },
                { qc_id: 4, order_id: 2, line_id: 3, check_date: '2026-11-05', inspector_name: 'Kamrul Hasan', inspected_qty: 400, passed_qty: 372, rejected_qty: 28 },
                { qc_id: 5, order_id: 2, line_id: 4, check_date: '2026-11-12', inspector_name: 'Sumon Mia', inspected_qty: 500, passed_qty: 468, rejected_qty: 32 },
                { qc_id: 6, order_id: 3, line_id: 5, check_date: '2026-11-17', inspector_name: 'Sumon Mia', inspected_qty: 350, passed_qty: 327, rejected_qty: 23 },
                { qc_id: 7, order_id: 4, line_id: 1, check_date: '2026-11-21', inspector_name: 'Anwar Hossain', inspected_qty: 300, passed_qty: 268, rejected_qty: 32 },
                { qc_id: 8, order_id: 5, line_id: 4, check_date: '2026-11-24', inspector_name: 'Kamrul Hasan', inspected_qty: 250, passed_qty: 240, rejected_qty: 10 }
            ],
            qc_defect: [
                { qc_defect_id: 1, qc_id: 1, defect_type_id: 1, defect_count: 10 },
                { qc_defect_id: 2, qc_id: 1, defect_type_id: 3, defect_count: 8 },
                { qc_defect_id: 3, qc_id: 1, defect_type_id: 4, defect_count: 7 },
                { qc_defect_id: 4, qc_id: 1, defect_type_id: 8, defect_count: 5 },
                { qc_defect_id: 5, qc_id: 2, defect_type_id: 2, defect_count: 12 },
                { qc_defect_id: 6, qc_id: 2, defect_type_id: 3, defect_count: 9 },
                { qc_defect_id: 7, qc_id: 2, defect_type_id: 7, defect_count: 6 },
                { qc_defect_id: 8, qc_id: 2, defect_type_id: 6, defect_count: 3 },
                { qc_defect_id: 9, qc_id: 2, defect_type_id: 8, defect_count: 4 },
                { qc_defect_id: 10, qc_id: 3, defect_type_id: 1, defect_count: 10 },
                { qc_defect_id: 11, qc_id: 3, defect_type_id: 5, defect_count: 9 },
                { qc_defect_id: 12, qc_id: 3, defect_type_id: 4, defect_count: 8 },
                { qc_defect_id: 13, qc_id: 3, defect_type_id: 8, defect_count: 5 },
                { qc_defect_id: 14, qc_id: 4, defect_type_id: 3, defect_count: 11 },
                { qc_defect_id: 15, qc_id: 4, defect_type_id: 6, defect_count: 5 },
                { qc_defect_id: 16, qc_id: 4, defect_type_id: 2, defect_count: 7 },
                { qc_defect_id: 17, qc_id: 4, defect_type_id: 1, defect_count: 5 },
                { qc_defect_id: 18, qc_id: 5, defect_type_id: 5, defect_count: 12 },
                { qc_defect_id: 19, qc_id: 5, defect_type_id: 7, defect_count: 10 },
                { qc_defect_id: 20, qc_id: 5, defect_type_id: 4, defect_count: 6 },
                { qc_defect_id: 21, qc_id: 5, defect_type_id: 8, defect_count: 4 },
                { qc_defect_id: 22, qc_id: 6, defect_type_id: 1, defect_count: 9 },
                { qc_defect_id: 23, qc_id: 6, defect_type_id: 2, defect_count: 8 },
                { qc_defect_id: 24, qc_id: 6, defect_type_id: 3, defect_count: 6 },
                { qc_defect_id: 25, qc_id: 7, defect_type_id: 3, defect_count: 14 },
                { qc_defect_id: 26, qc_id: 7, defect_type_id: 5, defect_count: 10 },
                { qc_defect_id: 27, qc_id: 7, defect_type_id: 4, defect_count: 4 },
                { qc_defect_id: 28, qc_id: 7, defect_type_id: 6, defect_count: 4 },
                { qc_defect_id: 29, qc_id: 8, defect_type_id: 8, defect_count: 6 },
                { qc_defect_id: 30, qc_id: 8, defect_type_id: 1, defect_count: 4 }
            ],
            shipment: [
                { shipment_id: 1, order_id: 1, invoice_no: 'INV-2026-0101', shipment_date: '2026-11-05', shipped_qty: 2000, ship_mode: 'Air', status: 'Delivered' },
                { shipment_id: 2, order_id: 1, invoice_no: 'INV-2026-0102', shipment_date: '2026-11-08', shipped_qty: 5000, ship_mode: 'Sea', status: 'In Transit' },
                { shipment_id: 3, order_id: 1, invoice_no: 'INV-2026-0103', shipment_date: '2026-11-10', shipped_qty: 5000, ship_mode: 'Sea', status: 'In Transit' },
                { shipment_id: 4, order_id: 2, invoice_no: 'INV-2026-0104', shipment_date: '2026-11-20', shipped_qty: 5000, ship_mode: 'Sea', status: 'In Transit' }
            ]
        };
    }

    // =========================================================================
    // 2. SCHEMA METADATA
    // =========================================================================
    const SCHEMA = {
        buyer: {
            kind: 'table', label: 'Buyers', singular: 'Buyer', group: 'Master Data', pk: 'buyer_id', defaultSort: 'buyer_id', defaultDir: 'ASC',
            description: 'International garment buyers and primary contact information.',
            columns: {
                buyer_id: { label: 'ID', type: 'pk', readonly: true },
                buyer_name: { label: 'Buyer Name', type: 'text', required: true, maxlength: 100, placeholder: 'e.g. Nordic Fashion AB' },
                country: { label: 'Country', type: 'text', required: true, maxlength: 60, placeholder: 'e.g. Sweden' },
                contact_person: { label: 'Contact Person', type: 'text', required: true, maxlength: 100, placeholder: 'e.g. Erik Lindqvist' },
                email: { label: 'Email', type: 'email', required: true, maxlength: 120, placeholder: 'contact@company.com' },
                phone: { label: 'Phone', type: 'tel', required: false, maxlength: 30, placeholder: '+46-8-5551-2034' }
            }
        },
        production_line: {
            kind: 'table', label: 'Production Lines', singular: 'Production Line', group: 'Master Data', pk: 'line_id', defaultSort: 'line_id', defaultDir: 'ASC',
            description: 'Factory sewing lines, supervisors, worker counts, and daily output capacity.',
            columns: {
                line_id: { label: 'ID', type: 'pk', readonly: true },
                line_name: { label: 'Line Name', type: 'text', required: true, maxlength: 50, placeholder: 'e.g. Line-06' },
                supervisor_name: { label: 'Supervisor', type: 'text', required: true, maxlength: 100, placeholder: 'e.g. Abdul Karim' },
                no_of_workers: { label: 'Workers', type: 'number', required: true, min: 1, step: 1 },
                daily_capacity: { label: 'Daily Capacity', type: 'number', required: true, min: 1, step: 1 }
            }
        },
        defect_type: {
            kind: 'table', label: 'Defect Types', singular: 'Defect Type', group: 'Master Data', pk: 'defect_type_id', defaultSort: 'defect_type_id', defaultDir: 'ASC',
            description: 'Standard garment defect catalog categorized by severity.',
            columns: {
                defect_type_id: { label: 'ID', type: 'pk', readonly: true },
                defect_name: { label: 'Defect Name', type: 'text', required: true, maxlength: 80, placeholder: 'e.g. Broken Stitch' },
                severity: { label: 'Severity', type: 'enum', required: true, options: ['Minor', 'Major', 'Critical'], badge: true },
                description: { label: 'Description', type: 'textarea', required: false, maxlength: 255, placeholder: 'Brief description of the defect' }
            }
        },
        orders: {
            kind: 'table', label: 'Orders', singular: 'Order', group: 'Orders & Styles', pk: 'order_id', defaultSort: 'order_id', defaultDir: 'DESC',
            description: 'Buyer purchase orders with target shipment dates, quantities, and fulfillment status.',
            columns: {
                order_id: { label: 'ID', type: 'pk', readonly: true },
                buyer_id: { label: 'Buyer', type: 'fk', required: true, fk: { table: 'buyer', valueCol: 'buyer_id', displayCol: 'buyer_name', formatOption: r => `${r.buyer_name} (${r.country})` } },
                order_no: { label: 'Order No', type: 'text', required: true, maxlength: 30, placeholder: 'e.g. ORD-2026-007' },
                order_date: { label: 'Order Date', type: 'date', required: true },
                shipment_date: { label: 'Shipment Date', type: 'date', required: true, help: 'Must be on or after Order Date.' },
                total_quantity: { label: 'Total Qty', type: 'number', required: true, min: 1, step: 1 },
                status: { label: 'Status', type: 'enum', required: true, default: 'Pending', options: ['Pending', 'In Production', 'Partially Shipped', 'Shipped'], badge: true }
            }
        },
        style: {
            kind: 'table', label: 'Styles', singular: 'Style', group: 'Orders & Styles', pk: 'style_id', defaultSort: 'style_id', defaultDir: 'DESC',
            description: 'Garment styles, quantities, and unit prices associated with each order.',
            columns: {
                style_id: { label: 'ID', type: 'pk', readonly: true },
                order_id: { label: 'Order', type: 'fk', required: true, fk: { table: 'orders', valueCol: 'order_id', displayCol: 'order_no', formatOption: r => `${r.order_no} [${r.status}]` } },
                style_name: { label: 'Style Name', type: 'text', required: true, maxlength: 100, placeholder: 'e.g. Classic Polo Shirt' },
                description: { label: 'Description', type: 'textarea', required: false, maxlength: 255, placeholder: 'Fabric, GSM, cut details' },
                quantity: { label: 'Quantity', type: 'number', required: true, min: 1, step: 1 },
                unit_price: { label: 'Unit Price ($)', type: 'decimal', required: true, min: 0.01, step: '0.01' }
            }
        },
        line_assignment: {
            kind: 'table', label: 'Line Assignments', singular: 'Line Assignment', group: 'Production', pk: 'assignment_id', defaultSort: 'assignment_id', defaultDir: 'DESC',
            description: 'Allocation of orders to sewing lines with start/end dates and daily targets.',
            columns: {
                assignment_id: { label: 'ID', type: 'pk', readonly: true },
                order_id: { label: 'Order', type: 'fk', required: true, fk: { table: 'orders', valueCol: 'order_id', displayCol: 'order_no', formatOption: r => `${r.order_no} (Qty: ${r.total_quantity})` } },
                line_id: { label: 'Line', type: 'fk', required: true, fk: { table: 'production_line', valueCol: 'line_id', displayCol: 'line_name', formatOption: r => `${r.line_name} - ${r.supervisor_name}` } },
                start_date: { label: 'Start Date', type: 'date', required: true },
                end_date: { label: 'End Date', type: 'date', required: false, help: 'Optional. If set, must be on or after Start Date.' },
                daily_target: { label: 'Daily Target', type: 'number', required: true, min: 1, step: 1 }
            }
        },
        production_log: {
            kind: 'table', label: 'Production Logs', singular: 'Production Log', group: 'Production', pk: 'log_id', defaultSort: 'log_id', defaultDir: 'DESC',
            description: 'Stage-wise daily production batch entries across Cutting, Sewing, Finishing, and Packing.',
            columns: {
                log_id: { label: 'ID', type: 'pk', readonly: true },
                order_id: { label: 'Order', type: 'fk', required: true, fk: { table: 'orders', valueCol: 'order_id', displayCol: 'order_no', formatOption: r => `${r.order_no} [${r.status}]` } },
                line_id: { label: 'Line', type: 'fk', required: true, fk: { table: 'production_line', valueCol: 'line_id', displayCol: 'line_name', formatOption: r => `${r.line_name} - ${r.supervisor_name}` } },
                stage: { label: 'Stage', type: 'enum', required: true, options: ['Cutting', 'Sewing', 'Finishing', 'Packing'], badge: true },
                log_date: { label: 'Log Date', type: 'date', required: true },
                pieces_count: { label: 'Pieces Count', type: 'number', required: true, min: 0, step: 1 },
                remarks: { label: 'Remarks', type: 'textarea', required: false, maxlength: 255, placeholder: 'Batch notes or delay reasons' }
            }
        },
        quality_check: {
            kind: 'table', label: 'Quality Checks', singular: 'Quality Check', group: 'Quality Control', pk: 'qc_id', defaultSort: 'qc_id', defaultDir: 'DESC',
            description: 'QC inspection records verifying passed + rejected equals inspected quantity.',
            columns: {
                qc_id: { label: 'ID', type: 'pk', readonly: true },
                order_id: { label: 'Order', type: 'fk', required: true, fk: { table: 'orders', valueCol: 'order_id', displayCol: 'order_no', formatOption: r => `${r.order_no} [${r.status}]` } },
                line_id: { label: 'Line', type: 'fk', required: true, fk: { table: 'production_line', valueCol: 'line_id', displayCol: 'line_name', formatOption: r => `${r.line_name} - ${r.supervisor_name}` } },
                check_date: { label: 'Check Date', type: 'date', required: true },
                inspector_name: { label: 'Inspector', type: 'text', required: true, maxlength: 100, placeholder: 'e.g. Anwar Hossain' },
                inspected_qty: { label: 'Inspected Qty', type: 'number', required: true, min: 1, step: 1 },
                passed_qty: { label: 'Passed Qty', type: 'number', required: true, min: 0, step: 1 },
                rejected_qty: { label: 'Rejected Qty', type: 'number', required: true, min: 0, step: 1, help: 'Passed Qty + Rejected Qty must equal Inspected Qty.' }
            }
        },
        qc_defect: {
            kind: 'table', label: 'QC Defects', singular: 'QC Defect', group: 'Quality Control', pk: 'qc_defect_id', defaultSort: 'qc_defect_id', defaultDir: 'DESC',
            description: 'Breakdown of specific defect types and counts found in each Quality Check.',
            columns: {
                qc_defect_id: { label: 'ID', type: 'pk', readonly: true },
                qc_id: { label: 'Quality Check', type: 'fk', required: true, fk: { table: 'quality_check', valueCol: 'qc_id', displayCol: 'inspector_name', formatOption: r => `QC #${r.qc_id} - ${r.inspector_name} (${r.check_date}, Rej: ${r.rejected_qty})` } },
                defect_type_id: { label: 'Defect Type', type: 'fk', required: true, fk: { table: 'defect_type', valueCol: 'defect_type_id', displayCol: 'defect_name', formatOption: r => `${r.defect_name} [${r.severity}]` } },
                defect_count: { label: 'Defect Count', type: 'number', required: true, min: 1, step: 1 }
            }
        },
        shipment: {
            kind: 'table', label: 'Shipments', singular: 'Shipment', group: 'Logistics', pk: 'shipment_id', defaultSort: 'shipment_id', defaultDir: 'DESC',
            description: 'Dispatch invoices and shipping records. Triggers validate quantity and update order status.',
            columns: {
                shipment_id: { label: 'ID', type: 'pk', readonly: true },
                order_id: { label: 'Order', type: 'fk', required: true, fk: { table: 'orders', valueCol: 'order_id', displayCol: 'order_no', formatOption: r => `${r.order_no} (Total: ${r.total_quantity} | ${r.status})` } },
                invoice_no: { label: 'Invoice No', type: 'text', required: true, maxlength: 30, placeholder: 'e.g. INV-2026-0105' },
                shipment_date: { label: 'Shipment Date', type: 'date', required: true },
                shipped_qty: { label: 'Shipped Qty', type: 'number', required: true, min: 1, step: 1, help: 'Cannot exceed remaining unshipped quantity on the order.' },
                ship_mode: { label: 'Ship Mode', type: 'enum', required: true, options: ['Sea', 'Air', 'Road'], badge: true },
                status: { label: 'Status', type: 'enum', required: true, default: 'Scheduled', options: ['Scheduled', 'In Transit', 'Delivered'], badge: true }
            }
        },
        // SQL VIEWS (READ-ONLY)
        v_order_progress: {
            kind: 'view', label: 'Order Progress', singular: 'Order Progress', group: 'SQL Views', pk: 'order_id', defaultSort: 'order_id', defaultDir: 'ASC',
            description: 'Stage-by-stage output (Cutting, Sewing, Finishing, Packing) and completion % per order.',
            columns: {
                order_id: { label: 'Order ID', type: 'number' },
                order_no: { label: 'Order No', type: 'text' },
                buyer_name: { label: 'Buyer', type: 'text' },
                total_quantity: { label: 'Total Qty', type: 'number' },
                shipment_date: { label: 'Shipment Date', type: 'date' },
                status: { label: 'Status', type: 'enum', badge: true },
                cut_qty: { label: 'Cut', type: 'number' },
                sewn_qty: { label: 'Sewn', type: 'number' },
                finished_qty: { label: 'Finished', type: 'number' },
                packed_qty: { label: 'Packed', type: 'number' },
                completion_pct: { label: 'Completion %', type: 'percent' }
            }
        },
        v_orders_at_risk: {
            kind: 'view', label: 'Orders at Risk', singular: 'Order at Risk', group: 'SQL Views', pk: 'order_id', defaultSort: 'days_left', defaultDir: 'ASC',
            description: 'Unshipped orders due within 30 days (or overdue) with less than 90% packed.',
            columns: {
                order_id: { label: 'Order ID', type: 'number' },
                order_no: { label: 'Order No', type: 'text' },
                buyer_name: { label: 'Buyer', type: 'text' },
                shipment_date: { label: 'Shipment Date', type: 'date' },
                days_left: { label: 'Days Left', type: 'days_left' },
                total_quantity: { label: 'Total Qty', type: 'number' },
                packed_qty: { label: 'Packed Qty', type: 'number' },
                completion_pct: { label: 'Completion %', type: 'percent' }
            }
        },
        v_line_performance: {
            kind: 'view', label: 'Line Performance', singular: 'Line Performance', group: 'SQL Views', pk: 'line_id', defaultSort: 'line_id', defaultDir: 'ASC',
            description: 'Total sewing output, QC inspected/rejected counts, and reject rate % per line.',
            columns: {
                line_id: { label: 'Line ID', type: 'number' },
                line_name: { label: 'Line Name', type: 'text' },
                supervisor_name: { label: 'Supervisor', type: 'text' },
                daily_capacity: { label: 'Daily Capacity', type: 'number' },
                total_sewn_qty: { label: 'Total Sewn', type: 'number' },
                inspected_qty: { label: 'Inspected', type: 'number' },
                rejected_qty: { label: 'Rejected', type: 'number' },
                reject_rate_pct: { label: 'Reject Rate %', type: 'percent_raw' }
            }
        },
        v_shipment_summary: {
            kind: 'view', label: 'Shipment Summary', singular: 'Shipment Summary', group: 'SQL Views', pk: 'order_no', defaultSort: 'order_no', defaultDir: 'ASC',
            description: 'Ordered vs. shipped quantities, remaining balance, and shipment count per order.',
            columns: {
                order_no: { label: 'Order No', type: 'text' },
                total_quantity: { label: 'Total Qty', type: 'number' },
                shipped_qty: { label: 'Shipped Qty', type: 'number' },
                balance_qty: { label: 'Balance Qty', type: 'number' },
                no_of_shipments: { label: 'Shipments', type: 'number' }
            }
        }
    };

    // =========================================================================
    // 3. STATE & STORAGE
    // =========================================================================
    let db = loadDb();
    const state = {
        page: 'dashboard', // 'dashboard' | 'table' | 'form'
        table: '',
        mode: 'add',       // 'add' | 'edit'
        editId: null,
        search: '',
        sortCol: '',
        sortDir: '',
        pageNum: 1,
        perPage: 15,
        flash: null
    };

    function loadDb() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.buyer && parsed.orders) {
                    return parsed;
                }
            }
        } catch (err) {
            console.warn('Could not read localStorage, using seed DB:', err);
        }
        const fresh = createSeedDb();
        saveDb(fresh);
        return fresh;
    }

    function saveDb(target) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(target || db));
        } catch (err) {
            console.warn('Could not persist to localStorage:', err);
        }
    }

    window.resetDemoDatabase = function () {
        if (!confirm('Reset all tables back to the original sample data from garmenttrack.sql?')) {
            return;
        }
        db = createSeedDb();
        saveDb();
        setFlash('success', 'Database reset to the initial sample dataset from garmenttrack.sql.');
        render();
    };

    // =========================================================================
    // 4. COMPUTED SQL VIEWS
    // =========================================================================
    function computeViewRows(viewKey) {
        if (viewKey === 'v_order_progress') {
            return db.orders.map(o => {
                const buyer = db.buyer.find(b => b.buyer_id === o.buyer_id);
                const logs = db.production_log.filter(l => l.order_id === o.order_id);
                const sumStage = st => logs.filter(l => l.stage === st).reduce((s, r) => s + Number(r.pieces_count), 0);
                const packed = sumStage('Packing');
                const pct = o.total_quantity > 0 ? Math.round((packed * 1000) / o.total_quantity) / 10 : 0;
                return {
                    order_id: o.order_id,
                    order_no: o.order_no,
                    buyer_name: buyer ? buyer.buyer_name : 'Unknown',
                    total_quantity: o.total_quantity,
                    shipment_date: o.shipment_date,
                    status: o.status,
                    cut_qty: sumStage('Cutting'),
                    sewn_qty: sumStage('Sewing'),
                    finished_qty: sumStage('Finishing'),
                    packed_qty: packed,
                    completion_pct: pct.toFixed(1)
                };
            });
        }

        if (viewKey === 'v_orders_at_risk') {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const progress = computeViewRows('v_order_progress');
            return progress
                .map(r => {
                    const ship = new Date(r.shipment_date + 'T00:00:00');
                    const daysLeft = Math.round((ship - today) / 86400000);
                    return {
                        order_id: r.order_id,
                        order_no: r.order_no,
                        buyer_name: r.buyer_name,
                        shipment_date: r.shipment_date,
                        days_left: daysLeft,
                        total_quantity: r.total_quantity,
                        packed_qty: r.packed_qty,
                        completion_pct: r.completion_pct,
                        _status: r.status
                    };
                })
                .filter(r => r._status !== 'Shipped' && r.days_left <= 30 && Number(r.completion_pct) < 90);
        }

        if (viewKey === 'v_line_performance') {
            return db.production_line.map(l => {
                const sewn = db.production_log
                    .filter(p => p.line_id === l.line_id && p.stage === 'Sewing')
                    .reduce((s, r) => s + Number(r.pieces_count), 0);
                const qcs = db.quality_check.filter(q => q.line_id === l.line_id);
                const inspected = qcs.reduce((s, r) => s + Number(r.inspected_qty), 0);
                const rejected = qcs.reduce((s, r) => s + Number(r.rejected_qty), 0);
                const rate = inspected > 0 ? ((rejected * 100) / inspected).toFixed(2) : null;
                return {
                    line_id: l.line_id,
                    line_name: l.line_name,
                    supervisor_name: l.supervisor_name,
                    daily_capacity: l.daily_capacity,
                    total_sewn_qty: sewn,
                    inspected_qty: inspected,
                    rejected_qty: rejected,
                    reject_rate_pct: rate
                };
            });
        }

        if (viewKey === 'v_shipment_summary') {
            return db.orders.map(o => {
                const ships = db.shipment.filter(s => s.order_id === o.order_id);
                const shipped = ships.reduce((sum, s) => sum + Number(s.shipped_qty), 0);
                return {
                    order_no: o.order_no,
                    total_quantity: o.total_quantity,
                    shipped_qty: shipped,
                    balance_qty: o.total_quantity - shipped,
                    no_of_shipments: ships.length
                };
            });
        }

        return [];
    }

    function getEntityRows(entityKey) {
        const meta = SCHEMA[entityKey];
        if (!meta) return [];
        return meta.kind === 'view' ? computeViewRows(entityKey) : (db[entityKey] || []);
    }

    // =========================================================================
    // 5. CRUD & SQL CONSTRAINT ENGINE
    // =========================================================================
    function nextPk(tableKey) {
        const pk = SCHEMA[tableKey].pk;
        const rows = db[tableKey] || [];
        if (rows.length === 0) return 1;
        return Math.max(...rows.map(r => Number(r[pk]) || 0)) + 1;
    }

    function saveRecord(tableKey, payload, editId) {
        const meta = SCHEMA[tableKey];
        const pkCol = meta.pk;
        const isEdit = editId !== null && editId !== undefined;
        const rows = db[tableKey];

        // Unique constraints from garmenttrack.sql
        const others = isEdit ? rows.filter(r => String(r[pkCol]) !== String(editId)) : rows;

        if (tableKey === 'buyer') {
            if (others.some(r => r.buyer_name.toLowerCase() === payload.buyer_name.toLowerCase())) {
                throw new Error(`Duplicate value '${payload.buyer_name}' violates unique constraint (uq_buyer_name).`);
            }
            if (others.some(r => r.email.toLowerCase() === payload.email.toLowerCase())) {
                throw new Error(`Duplicate value '${payload.email}' violates unique constraint (uq_buyer_email).`);
            }
        }
        if (tableKey === 'production_line') {
            if (others.some(r => r.line_name.toLowerCase() === payload.line_name.toLowerCase())) {
                throw new Error(`Duplicate value '${payload.line_name}' violates unique constraint (uq_line_name).`);
            }
        }
        if (tableKey === 'defect_type') {
            if (others.some(r => r.defect_name.toLowerCase() === payload.defect_name.toLowerCase())) {
                throw new Error(`Duplicate value '${payload.defect_name}' violates unique constraint (uq_defect_name).`);
            }
        }
        if (tableKey === 'orders') {
            if (others.some(r => r.order_no.toLowerCase() === payload.order_no.toLowerCase())) {
                throw new Error(`Duplicate value '${payload.order_no}' violates unique constraint (uq_order_no).`);
            }
            if (payload.shipment_date < payload.order_date) {
                throw new Error('Shipment Date must be on or after Order Date (ck_orders_dates).');
            }
        }
        if (tableKey === 'style') {
            if (others.some(r => r.order_id === payload.order_id && r.style_name.toLowerCase() === payload.style_name.toLowerCase())) {
                throw new Error(`Style '${payload.style_name}' already exists for this order (uq_style_order).`);
            }
        }
        if (tableKey === 'line_assignment') {
            if (others.some(r => r.order_id === payload.order_id && r.line_id === payload.line_id && r.start_date === payload.start_date)) {
                throw new Error('Duplicate assignment for this order, line, and start date (uq_assignment).');
            }
            if (payload.end_date && payload.end_date < payload.start_date) {
                throw new Error('End Date must be on or after Start Date (ck_assign_dates).');
            }
        }
        if (tableKey === 'quality_check') {
            if (payload.passed_qty + payload.rejected_qty !== payload.inspected_qty) {
                throw new Error('Passed Qty + Rejected Qty must equal Inspected Qty (ck_qc_balance).');
            }
        }
        if (tableKey === 'qc_defect') {
            if (others.some(r => r.qc_id === payload.qc_id && r.defect_type_id === payload.defect_type_id)) {
                throw new Error('This defect type is already logged for the selected Quality Check (uq_qc_defect).');
            }
        }
        if (tableKey === 'shipment') {
            if (others.some(r => r.invoice_no.toLowerCase() === payload.invoice_no.toLowerCase())) {
                throw new Error(`Duplicate invoice '${payload.invoice_no}' violates unique constraint (uq_invoice_no).`);
            }
            // Trigger trg_shipment_before_insert
            const order = db.orders.find(o => o.order_id === payload.order_id);
            if (!order) throw new Error('Referenced order does not exist.');
            const alreadyShipped = others
                .filter(s => s.order_id === payload.order_id)
                .reduce((sum, s) => sum + Number(s.shipped_qty), 0);
            if (alreadyShipped + payload.shipped_qty > order.total_quantity) {
                throw new Error('Shipped quantity exceeds the total order quantity (trg_shipment_before_insert).');
            }
        }

        let recordId;
        if (isEdit) {
            const idx = rows.findIndex(r => String(r[pkCol]) === String(editId));
            if (idx === -1) throw new Error(`${meta.singular} #${editId} was not found.`);
            rows[idx] = { ...rows[idx], ...payload };
            recordId = rows[idx][pkCol];
        } else {
            recordId = nextPk(tableKey);
            rows.push({ [pkCol]: recordId, ...payload });
        }

        // Trigger trg_shipment_after_insert
        if (tableKey === 'shipment') {
            const order = db.orders.find(o => o.order_id === payload.order_id);
            if (order) {
                const totalShipped = db.shipment
                    .filter(s => s.order_id === order.order_id)
                    .reduce((sum, s) => sum + Number(s.shipped_qty), 0);
                order.status = totalShipped >= order.total_quantity ? 'Shipped' : 'Partially Shipped';
            }
        }

        saveDb();
        return recordId;
    }

    function deleteRecord(tableKey, id) {
        const meta = SCHEMA[tableKey];
        const pkCol = meta.pk;
        const numId = Number(id);

        // Enforce ON DELETE RESTRICT rules from garmenttrack.sql
        if (tableKey === 'buyer' && db.orders.some(o => o.buyer_id === numId)) {
            throw new Error('Cannot delete this buyer because orders depend on it (fk_orders_buyer ON DELETE RESTRICT).');
        }
        if (tableKey === 'production_line') {
            if (db.line_assignment.some(a => a.line_id === numId) ||
                db.production_log.some(p => p.line_id === numId) ||
                db.quality_check.some(q => q.line_id === numId)) {
                throw new Error('Cannot delete this production line because assignments, logs, or QC records depend on it (ON DELETE RESTRICT).');
            }
        }
        if (tableKey === 'defect_type' && db.qc_defect.some(qd => qd.defect_type_id === numId)) {
            throw new Error('Cannot delete this defect type because QC defect records reference it (fk_qcd_defect ON DELETE RESTRICT).');
        }

        // Enforce ON DELETE CASCADE rules
        if (tableKey === 'orders') {
            const removedQcIds = new Set(db.quality_check.filter(q => q.order_id === numId).map(q => q.qc_id));
            db.style = db.style.filter(s => s.order_id !== numId);
            db.line_assignment = db.line_assignment.filter(a => a.order_id !== numId);
            db.production_log = db.production_log.filter(p => p.order_id !== numId);
            db.quality_check = db.quality_check.filter(q => q.order_id !== numId);
            db.qc_defect = db.qc_defect.filter(qd => !removedQcIds.has(qd.qc_id));
            db.shipment = db.shipment.filter(s => s.order_id !== numId);
        }
        if (tableKey === 'quality_check') {
            db.qc_defect = db.qc_defect.filter(qd => qd.qc_id !== numId);
        }

        db[tableKey] = db[tableKey].filter(r => String(r[pkCol]) !== String(id));
        saveDb();
    }

    // =========================================================================
    // 6. FORMATTING & BADGES
    // =========================================================================
    function esc(val) {
        return String(val ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function badgeClasses(val) {
        switch (val) {
            case 'Shipped':
            case 'Delivered':
            case 'Packing':
                return 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20';
            case 'In Production':
            case 'In Transit':
            case 'Sewing':
                return 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20';
            case 'Partially Shipped':
            case 'Finishing':
                return 'bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-600/20';
            case 'Pending':
            case 'Scheduled':
            case 'Minor':
                return 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20';
            case 'Cutting':
            case 'Sea':
                return 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-600/20';
            case 'Major':
                return 'bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-600/20';
            case 'Critical':
                return 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20';
            case 'Air':
                return 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/20';
            case 'Road':
                return 'bg-stone-100 text-stone-700 ring-1 ring-inset ring-stone-500/20';
            default:
                return 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/20';
        }
    }

    function renderBadge(val) {
        return `<span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeClasses(val)}">${esc(val)}</span>`;
    }

    function getFkLabel(colMeta, rawId) {
        if (!colMeta.fk) return '#' + rawId;
        const parentRows = db[colMeta.fk.table] || [];
        const match = parentRows.find(r => String(r[colMeta.fk.valueCol]) === String(rawId));
        return match ? match[colMeta.fk.displayCol] : '#' + rawId;
    }

    function formatCell(row, colName, colMeta) {
        const raw = row[colName];
        if (raw === null || raw === undefined || raw === '') {
            return '<span class="text-slate-400 italic text-xs">—</span>';
        }
        const type = colMeta.type || 'text';
        if (type === 'pk') {
            return `<span class="font-mono text-xs font-semibold text-slate-500">#${esc(raw)}</span>`;
        }
        if (type === 'fk') {
            const label = getFkLabel(colMeta, raw);
            return `<div class="flex items-center gap-1.5"><span class="font-medium text-slate-800">${esc(label)}</span><span class="font-mono text-[11px] text-slate-400">#${esc(raw)}</span></div>`;
        }
        if (colMeta.badge) {
            return renderBadge(String(raw));
        }
        if (type === 'decimal') {
            return `<span class="font-mono tabular-nums text-slate-800">$${Number(raw).toFixed(2)}</span>`;
        }
        if (type === 'number') {
            return `<span class="font-mono tabular-nums text-slate-800">${Number(raw).toLocaleString()}</span>`;
        }
        if (type === 'percent') {
            const pct = Math.max(0, Math.min(100, Number(raw)));
            const barColor = pct >= 90 ? 'bg-emerald-500' : (pct >= 50 ? 'bg-blue-500' : 'bg-amber-500');
            return `<div class="flex items-center gap-2 min-w-[110px]"><div class="w-16 bg-slate-200 rounded-full h-2 overflow-hidden"><div class="${barColor} h-2 rounded-full" style="width:${pct}%"></div></div><span class="font-mono text-xs font-semibold text-slate-700">${Number(raw).toFixed(1)}%</span></div>`;
        }
        if (type === 'percent_raw') {
            const val = Number(raw);
            const cls = val >= 7 ? 'text-rose-600 font-semibold' : (val >= 5 ? 'text-amber-600 font-semibold' : 'text-emerald-700 font-medium');
            return `<span class="font-mono text-xs ${cls}">${val.toFixed(2)}%</span>`;
        }
        if (type === 'days_left') {
            const days = Number(raw);
            if (days < 0) {
                return `<span class="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-600/20">${Math.abs(days)}d overdue</span>`;
            }
            if (days <= 14) {
                return `<span class="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-600/20">${days}d left</span>`;
            }
            return `<span class="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">${days}d left</span>`;
        }
        if (type === 'date') {
            return `<span class="font-mono text-xs text-slate-700 whitespace-nowrap">${esc(raw)}</span>`;
        }
        if (type === 'email') {
            return `<a href="mailto:${esc(raw)}" class="text-indigo-600 hover:text-indigo-800 hover:underline">${esc(raw)}</a>`;
        }
        const s = String(raw);
        if (s.length > 65) {
            return `<span title="${esc(s)}">${esc(s.slice(0, 62))}...</span>`;
        }
        return esc(s);
    }

    // =========================================================================
    // 7. NAVIGATION & RENDERING
    // =========================================================================
    function setFlash(type, message) {
        state.flash = { type, message };
    }

    window.navigate = function (page, tableKey, opts) {
        opts = opts || {};
        state.page = page;
        if (tableKey !== undefined) {
            if (state.table !== tableKey) {
                state.search = '';
                state.sortCol = '';
                state.sortDir = '';
                state.pageNum = 1;
            }
            state.table = tableKey;
        }
        if (opts.mode) state.mode = opts.mode;
        if (opts.editId !== undefined) state.editId = opts.editId;
        if (opts.clearFlash) state.flash = null;
        if (window.innerWidth < 1024) toggleSidebar(false);
        render();
    };

    window.toggleSidebar = function (open) {
        const sidebar = document.getElementById('sidebar');
        const backdrop = document.getElementById('sidebarBackdrop');
        if (open) {
            sidebar.classList.remove('-translate-x-full');
            backdrop.classList.remove('hidden');
        } else {
            sidebar.classList.add('-translate-x-full');
            backdrop.classList.add('hidden');
        }
    };

    function renderSidebar() {
        const nav = document.getElementById('sidebarNav');
        const groups = {};
        Object.entries(SCHEMA).forEach(([key, meta]) => {
            if (!groups[meta.group]) groups[meta.group] = [];
            groups[meta.group].push([key, meta]);
        });

        let html = `
            <div>
                <a href="#dashboard" onclick="navigate('dashboard', '', {clearFlash:true}); return false;"
                   class="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${state.page === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}">
                    <span class="flex items-center gap-2.5">
                        <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                        </svg>
                        Dashboard
                    </span>
                </a>
            </div>
        `;

        Object.entries(groups).forEach(([groupName, entries]) => {
            html += `<div><div class="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">${esc(groupName)}</div><div class="space-y-0.5">`;
            entries.forEach(([key, meta]) => {
                const isActive = (state.page === 'table' || state.page === 'form') && state.table === key;
                const count = getEntityRows(key).length;
                const icon = meta.kind === 'view'
                    ? `<svg class="w-3.5 h-3.5 shrink-0 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`
                    : `<svg class="w-3.5 h-3.5 shrink-0 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>`;
                html += `
                    <a href="#table=${esc(key)}" onclick="navigate('table', '${esc(key)}', {clearFlash:true}); return false;"
                       class="flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? 'bg-indigo-600 text-white font-medium' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}">
                        <span class="truncate flex items-center gap-2">${icon}<span class="truncate">${esc(meta.label)}</span></span>
                        <span class="ml-2 px-1.5 py-0.5 text-[11px] rounded-md tabular-nums ${isActive ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}">${count}</span>
                    </a>
                `;
            });
            html += `</div></div>`;
        });

        nav.innerHTML = html;
    }

    function renderFlash() {
        const box = document.getElementById('flashContainer');
        if (!state.flash) {
            box.innerHTML = '';
            return;
        }
        const isErr = state.flash.type === 'error';
        const cls = isErr ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-emerald-50 border-emerald-200 text-emerald-800';
        const icon = isErr
            ? `<svg class="w-5 h-5 text-rose-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
            : `<svg class="w-5 h-5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
        box.innerHTML = `
            <div class="rounded-xl border px-4 py-3 text-sm flex items-start justify-between gap-3 ${cls}">
                <div class="flex items-center gap-2.5">${icon}<span>${esc(state.flash.message)}</span></div>
                <button type="button" onclick="this.parentElement.remove()" class="text-current opacity-60 hover:opacity-100">&times;</button>
            </div>
        `;
    }

    function renderDashboard() {
        document.getElementById('pageTitle').textContent = 'Dashboard';
        document.getElementById('pageDescription').textContent = 'Real-time overview of garment orders, production lines, QC, and shipments.';
        document.getElementById('headerActions').innerHTML = '';

        const totalPieces = db.orders.reduce((s, o) => s + Number(o.total_quantity), 0);
        const shippedPieces = db.shipment.reduce((s, sh) => s + Number(sh.shipped_qty), 0);
        const orderProgress = computeViewRows('v_order_progress');
        const ordersAtRisk = computeViewRows('v_orders_at_risk');
        const linePerf = computeViewRows('v_line_performance');

        // Top defects
        const defectMap = {};
        db.qc_defect.forEach(qd => {
            defectMap[qd.defect_type_id] = (defectMap[qd.defect_type_id] || 0) + Number(qd.defect_count);
        });
        const topDefects = Object.entries(defectMap)
            .map(([id, total]) => {
                const dt = db.defect_type.find(d => d.defect_type_id === Number(id));
                return dt ? { defect_name: dt.defect_name, severity: dt.severity, total_defects: total } : null;
            })
            .filter(Boolean)
            .sort((a, b) => b.total_defects - a.total_defects)
            .slice(0, 6);

        const shortcuts = [
            ['buyer', '+ Buyer'],
            ['orders', '+ Order'],
            ['style', '+ Style'],
            ['production_log', '+ Production Log'],
            ['quality_check', '+ Quality Check'],
            ['shipment', '+ Shipment']
        ];

        const html = `
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Total Orders</span>
                        <span class="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                        </span>
                    </div>
                    <div class="mt-3 text-2xl font-bold text-slate-900 tabular-nums">${db.orders.length.toLocaleString()}</div>
                    <div class="mt-1 text-xs text-slate-500">Across ${db.buyer.length.toLocaleString()} international buyers</div>
                </div>

                <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Ordered vs. Shipped</span>
                        <span class="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>
                        </span>
                    </div>
                    <div class="mt-3 text-2xl font-bold text-slate-900 tabular-nums">${shippedPieces.toLocaleString()} <span class="text-sm font-normal text-slate-400">/ ${totalPieces.toLocaleString()}</span></div>
                    <div class="mt-1 text-xs text-slate-500">${db.shipment.length.toLocaleString()} shipment invoices recorded</div>
                </div>

                <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Production Lines</span>
                        <span class="p-2 rounded-lg bg-sky-50 text-sky-600">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                        </span>
                    </div>
                    <div class="mt-3 text-2xl font-bold text-slate-900 tabular-nums">${db.production_line.length.toLocaleString()}</div>
                    <div class="mt-1 text-xs text-slate-500">Active factory sewing lines</div>
                </div>

                <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Orders at Risk</span>
                        <span class="p-2 rounded-lg ${ordersAtRisk.length > 0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                        </span>
                    </div>
                    <div class="mt-3 text-2xl font-bold tabular-nums ${ordersAtRisk.length > 0 ? 'text-rose-600' : 'text-emerald-600'}">${ordersAtRisk.length}</div>
                    <div class="mt-1 text-xs text-slate-500">Due &le; 30 days &amp; &lt; 90% packed</div>
                </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                <div class="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 class="text-sm font-semibold text-slate-900">Quick Insert Actions</h2>
                        <p class="text-xs text-slate-500">Jump straight to creating records in any core table.</p>
                    </div>
                    <div class="flex flex-wrap gap-2">
                        ${shortcuts.map(([tbl, lbl]) => `
                            <button type="button" onclick="navigate('form', '${tbl}', {mode:'add', clearFlash:true})"
                                    class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-700 transition-colors">
                                ${esc(lbl)}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div>
                        <h2 class="text-sm font-semibold text-slate-900">Order Production Progress</h2>
                        <p class="text-xs text-slate-500">Live data from SQL view <code class="text-indigo-600">v_order_progress</code></p>
                    </div>
                    <button type="button" onclick="navigate('table', 'orders', {clearFlash:true})" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">Manage Orders &rarr;</button>
                </div>
                <div class="overflow-x-auto">
                    <table class="min-w-full divide-y divide-slate-200 text-sm">
                        <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                            <tr>
                                <th class="px-4 py-3 text-left">Order</th>
                                <th class="px-4 py-3 text-left">Buyer</th>
                                <th class="px-4 py-3 text-left">Due Date</th>
                                <th class="px-4 py-3 text-left">Status</th>
                                <th class="px-4 py-3 text-right">Cut</th>
                                <th class="px-4 py-3 text-right">Sewn</th>
                                <th class="px-4 py-3 text-right">Finished</th>
                                <th class="px-4 py-3 text-right">Packed</th>
                                <th class="px-4 py-3 text-left">Completion</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 bg-white">
                            ${orderProgress.map(r => `
                                <tr class="hover:bg-slate-50/80">
                                    <td class="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">${esc(r.order_no)}</td>
                                    <td class="px-4 py-3 text-slate-600">${esc(r.buyer_name)}</td>
                                    <td class="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap">${esc(r.shipment_date)}</td>
                                    <td class="px-4 py-3 whitespace-nowrap">${renderBadge(r.status)}</td>
                                    <td class="px-4 py-3 text-right font-mono tabular-nums text-slate-700">${Number(r.cut_qty).toLocaleString()}</td>
                                    <td class="px-4 py-3 text-right font-mono tabular-nums text-slate-700">${Number(r.sewn_qty).toLocaleString()}</td>
                                    <td class="px-4 py-3 text-right font-mono tabular-nums text-slate-700">${Number(r.finished_qty).toLocaleString()}</td>
                                    <td class="px-4 py-3 text-right font-mono tabular-nums text-slate-900 font-medium">${Number(r.packed_qty).toLocaleString()} <span class="text-slate-400 font-normal">/ ${Number(r.total_quantity).toLocaleString()}</span></td>
                                    <td class="px-4 py-3">${formatCell(r, 'completion_pct', { type: 'percent' })}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                        <div>
                            <h2 class="text-sm font-semibold text-slate-900">Delay Risk Alerts</h2>
                            <p class="text-xs text-slate-500">From SQL view <code class="text-indigo-600">v_orders_at_risk</code></p>
                        </div>
                        <button type="button" onclick="navigate('table', 'v_orders_at_risk', {clearFlash:true})" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">View All &rarr;</button>
                    </div>
                    ${ordersAtRisk.length === 0
                        ? '<div class="p-6 text-center text-sm text-slate-500">No orders are currently flagged at risk of delay.</div>'
                        : `<div class="divide-y divide-slate-100">${ordersAtRisk.map(risk => `
                            <div class="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50">
                                <div>
                                    <div class="font-medium text-sm text-slate-900">${esc(risk.order_no)} <span class="font-normal text-slate-500">&mdash; ${esc(risk.buyer_name)}</span></div>
                                    <div class="text-xs text-slate-500 mt-0.5">Due ${esc(risk.shipment_date)} &bull; Packed ${Number(risk.packed_qty).toLocaleString()} / ${Number(risk.total_quantity).toLocaleString()} (${esc(risk.completion_pct)}%)</div>
                                </div>
                                <div class="shrink-0">${formatCell(risk, 'days_left', { type: 'days_left' })}</div>
                            </div>`).join('')}</div>`
                    }
                </div>

                <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                        <div>
                            <h2 class="text-sm font-semibold text-slate-900">Line Performance &amp; Top Defects</h2>
                            <p class="text-xs text-slate-500">From <code class="text-indigo-600">v_line_performance</code> &amp; <code class="text-indigo-600">qc_defect</code></p>
                        </div>
                        <button type="button" onclick="navigate('table', 'v_line_performance', {clearFlash:true})" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">Details &rarr;</button>
                    </div>
                    <div class="p-5 space-y-5">
                        <div class="overflow-x-auto">
                            <table class="min-w-full text-xs">
                                <thead>
                                    <tr class="text-left text-slate-500 border-b border-slate-200">
                                        <th class="pb-2 font-semibold">Line</th>
                                        <th class="pb-2 font-semibold">Supervisor</th>
                                        <th class="pb-2 font-semibold text-right">Sewn Qty</th>
                                        <th class="pb-2 font-semibold text-right">Reject Rate</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100">
                                    ${linePerf.map(lp => `
                                        <tr>
                                            <td class="py-2 font-medium text-slate-800">${esc(lp.line_name)}</td>
                                            <td class="py-2 text-slate-600">${esc(lp.supervisor_name)}</td>
                                            <td class="py-2 text-right font-mono tabular-nums">${Number(lp.total_sewn_qty).toLocaleString()}</td>
                                            <td class="py-2 text-right">${lp.reject_rate_pct !== null ? formatCell(lp, 'reject_rate_pct', { type: 'percent_raw' }) : '<span class="text-slate-400">—</span>'}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>

                        <div class="pt-3 border-t border-slate-100">
                            <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">Top Reported Defects</h3>
                            <div class="flex flex-wrap gap-2">
                                ${topDefects.map(def => `
                                    <div class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs">
                                        <span class="font-medium text-slate-800">${esc(def.defect_name)}</span>
                                        ${renderBadge(def.severity)}
                                        <span class="font-mono font-semibold text-slate-700">${Number(def.total_defects).toLocaleString()}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('mainContent').innerHTML = html;
    }

    function renderTable() {
        const tableKey = state.table;
        const meta = SCHEMA[tableKey];
        if (!meta) return renderDashboard();

        const isBase = meta.kind === 'table';
        document.getElementById('pageTitle').textContent = meta.label;
        document.getElementById('pageDescription').textContent = meta.description;
        document.getElementById('headerActions').innerHTML = isBase
            ? `<button type="button" onclick="navigate('form', '${tableKey}', {mode:'add', clearFlash:true})"
                    class="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                    Add ${esc(meta.singular)}
               </button>`
            : '';

        let rows = [...getEntityRows(tableKey)];
        const q = state.search.trim().toLowerCase();
        if (q !== '') {
            rows = rows.filter(row => {
                return Object.entries(meta.columns).some(([colName, colMeta]) => {
                    const val = row[colName];
                    if (val !== null && val !== undefined && String(val).toLowerCase().includes(q)) return true;
                    if (colMeta.type === 'fk') {
                        const label = getFkLabel(colMeta, val);
                        if (String(label).toLowerCase().includes(q)) return true;
                    }
                    return false;
                });
            });
        }

        const sortCol = state.sortCol || meta.defaultSort;
        const sortDir = state.sortDir || meta.defaultDir;
        rows.sort((a, b) => {
            const av = a[sortCol] ?? '';
            const bv = b[sortCol] ?? '';
            const na = Number(av);
            const nb = Number(bv);
            let cmp;
            if (av !== '' && bv !== '' && !isNaN(na) && !isNaN(nb)) {
                cmp = na - nb;
            } else {
                cmp = String(av).localeCompare(String(bv));
            }
            return sortDir === 'DESC' ? -cmp : cmp;
        });

        const total = rows.length;
        const totalPages = Math.max(1, Math.ceil(total / state.perPage));
        state.pageNum = Math.max(1, Math.min(state.pageNum, totalPages));
        const offset = (state.pageNum - 1) * state.perPage;
        const pageRows = rows.slice(offset, offset + state.perPage);
        const colEntries = Object.entries(meta.columns);

        const html = `
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="p-4 sm:px-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/60">
                    <div class="flex items-center gap-2 w-full sm:max-w-md">
                        <div class="relative flex-1">
                            <svg class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                            </svg>
                            <input type="text" id="tableSearchInput" value="${esc(state.search)}"
                                   placeholder="Search ${esc(meta.label.toLowerCase())}..."
                                   oninput="onSearchInput(this.value)"
                                   class="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        </div>
                        ${state.search !== '' ? `
                            <button type="button" onclick="onSearchInput('');"
                                    class="px-3 py-2 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100">
                                Clear
                            </button>` : ''}
                    </div>
                    <div class="flex items-center gap-3 text-xs text-slate-500">
                        <span>Showing <strong class="text-slate-800">${pageRows.length}</strong> of <strong class="text-slate-800">${total.toLocaleString()}</strong> record${total === 1 ? '' : 's'}</span>
                        ${isBase
                            ? `<span class="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20">Table: ${esc(tableKey)}</span>`
                            : `<span class="inline-flex items-center rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-medium text-slate-700">Read-Only SQL View</span>`
                        }
                    </div>
                </div>

                <div class="overflow-x-auto">
                    <table class="min-w-full divide-y divide-slate-200 text-sm">
                        <thead class="bg-slate-50">
                            <tr>
                                ${colEntries.map(([colName, colMeta]) => {
                                    const isCur = sortCol === colName;
                                    const nextDir = (isCur && sortDir === 'ASC') ? 'DESC' : 'ASC';
                                    return `
                                        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 whitespace-nowrap">
                                            <button type="button" onclick="onSort('${colName}', '${nextDir}')" class="inline-flex items-center gap-1 hover:text-indigo-600 group">
                                                <span>${esc(colMeta.label)}</span>
                                                ${isCur
                                                    ? `<span class="text-indigo-600 font-bold">${sortDir === 'ASC' ? '↑' : '↓'}</span>`
                                                    : '<span class="text-slate-300 opacity-0 group-hover:opacity-100">↕</span>'
                                                }
                                            </button>
                                        </th>
                                    `;
                                }).join('')}
                                ${isBase ? '<th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-600 whitespace-nowrap">Actions</th>' : ''}
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 bg-white">
                            ${pageRows.length === 0
                                ? `<tr><td colspan="${colEntries.length + (isBase ? 1 : 0)}" class="px-6 py-12 text-center text-sm text-slate-400">
                                    ${state.search !== '' ? `No records matched "${esc(state.search)}".` : `No records found in ${esc(meta.label)}.`}
                                   </td></tr>`
                                : pageRows.map(row => {
                                    const rowId = row[meta.pk];
                                    return `
                                        <tr class="hover:bg-slate-50/90 transition-colors">
                                            ${colEntries.map(([colName, colMeta]) => `<td class="px-4 py-3 text-slate-700 align-middle">${formatCell(row, colName, colMeta)}</td>`).join('')}
                                            ${isBase ? `
                                                <td class="px-4 py-3 text-right whitespace-nowrap align-middle">
                                                    <div class="inline-flex items-center gap-1.5">
                                                        <button type="button" onclick="navigate('form', '${tableKey}', {mode:'edit', editId:${JSON.stringify(rowId)}, clearFlash:true})"
                                                                class="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-700 transition-colors">
                                                            Edit
                                                        </button>
                                                        <button type="button" onclick="promptDelete('${tableKey}', ${JSON.stringify(rowId)}, '${esc(meta.singular)} #${esc(rowId)}')"
                                                                class="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-white px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors">
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            ` : ''}
                                        </tr>
                                    `;
                                }).join('')
                            }
                        </tbody>
                    </table>
                </div>

                ${totalPages > 1 ? `
                    <div class="px-4 sm:px-5 py-3 border-t border-slate-200 bg-slate-50/60 flex items-center justify-between gap-4 text-xs">
                        <div class="text-slate-500">Page <strong class="text-slate-800">${state.pageNum}</strong> of <strong class="text-slate-800">${totalPages}</strong></div>
                        <div class="flex items-center gap-1.5">
                            ${state.pageNum > 1 ? `<button type="button" onclick="onPage(${state.pageNum - 1})" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 font-medium">&larr; Previous</button>` : ''}
                            ${state.pageNum < totalPages ? `<button type="button" onclick="onPage(${state.pageNum + 1})" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 font-medium">Next &rarr;</button>` : ''}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;

        document.getElementById('mainContent').innerHTML = html;
    }

    function renderForm(submittedValues, dbError) {
        const tableKey = state.table;
        const meta = SCHEMA[tableKey];
        const isEdit = state.mode === 'edit';
        let values = submittedValues || {};

        if (!submittedValues && isEdit) {
            const existing = (db[tableKey] || []).find(r => String(r[meta.pk]) === String(state.editId));
            if (!existing) {
                setFlash('error', `${meta.singular} #${state.editId} not found.`);
                return navigate('table', tableKey);
            }
            values = existing;
        }

        document.getElementById('pageTitle').textContent = (isEdit ? 'Edit ' : 'Add ') + meta.singular;
        document.getElementById('pageDescription').textContent = meta.description;
        document.getElementById('headerActions').innerHTML = '';

        const fieldsHtml = Object.entries(meta.columns).map(([colName, colMeta]) => {
            if (colMeta.type === 'pk' || colMeta.readonly) return '';
            const val = values[colName] !== undefined && values[colName] !== null ? values[colName] : (colMeta.default || '');
            const reqAttr = colMeta.required ? 'required' : '';
            const fullWidth = colMeta.type === 'textarea' ? 'sm:col-span-2' : '';
            const baseCls = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';
            let inputHtml = '';

            if (colMeta.type === 'fk') {
                const options = db[colMeta.fk.table] || [];
                inputHtml = `
                    <select id="field_${colName}" name="${colName}" ${reqAttr} class="${baseCls}">
                        <option value="">-- Select ${esc(colMeta.label)} --</option>
                        ${options.map(opt => {
                            const id = opt[colMeta.fk.valueCol];
                            const selected = String(val) === String(id) ? 'selected' : '';
                            return `<option value="${esc(id)}" ${selected}>#${esc(id)} &mdash; ${esc(colMeta.fk.formatOption(opt))}</option>`;
                        }).join('')}
                    </select>
                `;
            } else if (colMeta.type === 'enum') {
                inputHtml = `
                    <select id="field_${colName}" name="${colName}" ${reqAttr} class="${baseCls}">
                        ${!colMeta.required ? '<option value="">-- Select --</option>' : ''}
                        ${colMeta.options.map(opt => `<option value="${esc(opt)}" ${String(val) === String(opt) ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
                    </select>
                `;
            } else if (colMeta.type === 'textarea') {
                inputHtml = `<textarea id="field_${colName}" name="${colName}" rows="3" ${colMeta.maxlength ? `maxlength="${colMeta.maxlength}"` : ''} ${reqAttr} placeholder="${esc(colMeta.placeholder || '')}" class="${baseCls}">${esc(val)}</textarea>`;
            } else if (colMeta.type === 'number' || colMeta.type === 'decimal') {
                inputHtml = `<input type="number" id="field_${colName}" name="${colName}" value="${esc(val)}" ${colMeta.min !== undefined ? `min="${colMeta.min}"` : ''} step="${colMeta.step || 1}" ${reqAttr} class="${baseCls}">`;
            } else if (colMeta.type === 'date') {
                inputHtml = `<input type="date" id="field_${colName}" name="${colName}" value="${esc(val)}" ${reqAttr} class="${baseCls}">`;
            } else {
                const t = colMeta.type === 'email' ? 'email' : (colMeta.type === 'tel' ? 'tel' : 'text');
                inputHtml = `<input type="${t}" id="field_${colName}" name="${colName}" value="${esc(val)}" ${colMeta.maxlength ? `maxlength="${colMeta.maxlength}"` : ''} ${reqAttr} placeholder="${esc(colMeta.placeholder || '')}" class="${baseCls}">`;
            }

            return `
                <div class="${fullWidth}">
                    <label for="field_${colName}" class="block text-sm font-medium text-slate-700 mb-1.5">
                        ${esc(colMeta.label)}
                        ${colMeta.required ? '<span class="text-rose-500">*</span>' : '<span class="text-xs font-normal text-slate-400">(optional)</span>'}
                    </label>
                    ${inputHtml}
                    ${colMeta.help ? `<p class="mt-1 text-xs text-slate-500">${esc(colMeta.help)}</p>` : ''}
                </div>
            `;
        }).join('');

        document.getElementById('mainContent').innerHTML = `
            <div class="max-w-3xl mx-auto">
                <div class="mb-4 flex items-center justify-between">
                    <button type="button" onclick="navigate('table', '${tableKey}', {clearFlash:true})"
                            class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900">
                        &larr; Back to ${esc(meta.label)}
                    </button>
                    ${isEdit ? `<span class="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-200 text-slate-700">${esc(meta.pk)} = #${esc(state.editId)}</span>` : ''}
                </div>

                <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div class="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
                        <h2 class="text-base font-semibold text-slate-900">${isEdit ? 'Modify ' + esc(meta.singular) : 'Add New ' + esc(meta.singular)}</h2>
                        <p class="text-xs text-slate-500 mt-0.5">${esc(meta.description)}</p>
                    </div>
                    <form id="entityForm" class="p-6 space-y-5">
                        ${dbError ? `<div class="rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800"><strong class="font-semibold">Database Rejected Change:</strong> ${esc(dbError)}</div>` : ''}
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">${fieldsHtml}</div>
                        ${tableKey === 'quality_check' ? '<div id="qcBalanceHint" class="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600">QC Balance Check: Passed + Rejected must equal Inspected Qty.</div>' : ''}
                        <div class="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                            <button type="button" onclick="navigate('table', '${tableKey}', {clearFlash:true})"
                                    class="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50">
                                Cancel
                            </button>
                            <button type="submit"
                                    class="px-5 py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 transition-colors">
                                ${isEdit ? 'Save Changes' : 'Insert ' + esc(meta.singular)}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        const formEl = document.getElementById('entityForm');
        formEl.addEventListener('submit', function (ev) {
            ev.preventDefault();
            const fd = new FormData(formEl);
            const payload = {};
            const rawValues = {};

            Object.entries(meta.columns).forEach(([colName, colMeta]) => {
                if (colMeta.type === 'pk' || colMeta.readonly) return;
                const raw = String(fd.get(colName) ?? '').trim();
                rawValues[colName] = raw;
                if (raw === '') {
                    payload[colName] = null;
                } else if (colMeta.type === 'number' || colMeta.type === 'fk') {
                    payload[colName] = parseInt(raw, 10);
                } else if (colMeta.type === 'decimal') {
                    payload[colName] = Number(parseFloat(raw).toFixed(2));
                } else {
                    payload[colName] = raw;
                }
            });

            try {
                const savedId = saveRecord(tableKey, payload, isEdit ? state.editId : null);
                setFlash('success', isEdit ? `${meta.singular} #${savedId} updated successfully.` : `New ${meta.singular} (#${savedId}) inserted successfully.`);
                navigate('table', tableKey);
            } catch (err) {
                renderForm(rawValues, err.message);
            }
        });

        if (tableKey === 'quality_check') {
            const inspected = document.getElementById('field_inspected_qty');
            const passed = document.getElementById('field_passed_qty');
            const rejected = document.getElementById('field_rejected_qty');
            const hint = document.getElementById('qcBalanceHint');
            const updateHint = () => {
                const i = parseInt(inspected.value || '0', 10);
                const p = parseInt(passed.value || '0', 10);
                const r = parseInt(rejected.value || '0', 10);
                if (i > 0 && p + r === i) {
                    hint.className = 'rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-700 font-medium';
                    hint.textContent = `Valid QC balance: ${p} passed + ${r} rejected = ${i} inspected.`;
                } else {
                    hint.className = 'rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-800';
                    hint.textContent = `Current sum: ${p} + ${r} = ${p + r} (target Inspected Qty: ${i}).`;
                }
            };
            const syncRejected = () => {
                const i = parseInt(inspected.value, 10);
                const p = parseInt(passed.value, 10);
                if (!isNaN(i) && !isNaN(p) && i >= p && p >= 0) {
                    rejected.value = i - p;
                }
                updateHint();
            };
            inspected.addEventListener('input', syncRejected);
            passed.addEventListener('input', syncRejected);
            rejected.addEventListener('input', updateHint);
            updateHint();
        }
    }

    // Table controls
    window.onSearchInput = function (val) {
        state.search = val;
        state.pageNum = 1;
        renderTable();
        const input = document.getElementById('tableSearchInput');
        if (input) {
            input.focus();
            input.setSelectionRange(val.length, val.length);
        }
    };

    window.onSort = function (col, dir) {
        state.sortCol = col;
        state.sortDir = dir;
        renderTable();
    };

    window.onPage = function (p) {
        state.pageNum = p;
        renderTable();
    };

    // Delete modal controls
    let pendingDelete = null;
    window.promptDelete = function (tableKey, id, label) {
        pendingDelete = { tableKey, id };
        document.getElementById('deleteLabel').textContent = label;
        const modal = document.getElementById('deleteModal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    };

    window.closeDeleteModal = function () {
        pendingDelete = null;
        const modal = document.getElementById('deleteModal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    document.getElementById('confirmDeleteBtn').addEventListener('click', function () {
        if (!pendingDelete) return;
        const { tableKey, id } = pendingDelete;
        const meta = SCHEMA[tableKey];
        closeDeleteModal();
        try {
            deleteRecord(tableKey, id);
            setFlash('success', `${meta.singular} #${id} deleted successfully.`);
        } catch (err) {
            setFlash('error', err.message);
        }
        render();
    });

    function render() {
        renderSidebar();
        renderFlash();
        if (state.page === 'table') {
            renderTable();
        } else if (state.page === 'form') {
            renderForm();
        } else {
            renderDashboard();
        }
    }

    // Boot
    render();
})();

