INSERT INTO facilities (name, city, state)
VALUES
('Columbia Storage Center', 'Columbia', 'MO'),
('Stadium Storage', 'Columbia', 'MO'),
('Jefferson Storage', 'Jefferson City', 'MO');

INSERT INTO units
(facility_id, size, monthly_price, available)
VALUES
(1, '5x5', 59.00, true),
(1, '10x10', 99.00, true),
(1, '10x20', 149.00, false),
(2, '5x10', 69.00, true);