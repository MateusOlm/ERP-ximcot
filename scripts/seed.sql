\set ON_ERROR_STOP on

BEGIN;

-- IDs determinísticos tornam este seed seguro para reexecução.
CREATE TEMP TABLE _seed_branches (
  branch_no integer PRIMARY KEY,
  company_no integer NOT NULL,
  branch_order integer NOT NULL,
  branch_id char(32) NOT NULL,
  company_id char(32) NOT NULL,
  branch_name varchar(150) NOT NULL
) ON COMMIT DROP;

INSERT INTO _seed_branches
  (branch_no, company_no, branch_order, branch_id, company_id, branch_name)
VALUES
  (1, 1, 1, md5('erp-seed/branch/1/1'), md5('erp-seed/company/1'), 'Recife - Matriz'),
  (2, 1, 2, md5('erp-seed/branch/1/2'), md5('erp-seed/company/1'), 'Olinda'),
  (3, 1, 3, md5('erp-seed/branch/1/3'), md5('erp-seed/company/1'), 'Jaboatão'),
  (4, 2, 1, md5('erp-seed/branch/2/1'), md5('erp-seed/company/2'), 'João Pessoa - Matriz'),
  (5, 2, 2, md5('erp-seed/branch/2/2'), md5('erp-seed/company/2'), 'Campina Grande'),
  (6, 3, 1, md5('erp-seed/branch/3/1'), md5('erp-seed/company/3'), 'Natal - Matriz'),
  (7, 3, 2, md5('erp-seed/branch/3/2'), md5('erp-seed/company/3'), 'Mossoró');

INSERT INTO companies (id, name, root)
VALUES
  (md5('erp-seed/company/1'), 'Ximcot Comércio e Distribuição', '11000000'),
  (md5('erp-seed/company/2'), 'Nordeste Atacado', '22000000'),
  (md5('erp-seed/company/3'), 'Potiguar Utilidades', '33000000')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  root = EXCLUDED.root;

INSERT INTO branches (id, name, "branchOrder", "companyForeignId", document)
SELECT b.branch_id, b.branch_name, b.branch_order::text, b.company_id,
       c.root || lpad(b.branch_order::text, 4, '0') || '00'
FROM _seed_branches b
JOIN companies c ON c.id = b.company_id
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  "branchOrder" = EXCLUDED."branchOrder",
  "companyForeignId" = EXCLUDED."companyForeignId",
  document = EXCLUDED.document;

-- Login: admin / Senha: admin (bcrypt, cost 12).
INSERT INTO users (id, username, document, email, telephone, password)
VALUES (
  md5('erp-seed/user/admin'),
  'admin',
  '00000000000000',
  'admin@ximcot.local',
  '81999999999',
  '$2b$12$yozYOFcRZQPELDSl5SLpgesJszodzr4o.wbKl/iaG67SX7dvaNI6S'
)
ON CONFLICT (id) DO UPDATE SET
  username = EXCLUDED.username,
  document = EXCLUDED.document,
  email = EXCLUDED.email,
  telephone = EXCLUDED.telephone,
  password = EXCLUDED.password;

INSERT INTO modules (id, "applicationModule")
SELECT md5('erp-seed/module/' || module_name), module_name
FROM unnest(ARRAY[
  'ACCESS', 'CASHIER', 'COMPANY', 'INVOICE', 'ORDER', 'PARTNER', 'PRODUCT', 'IA'
]) AS module_name
ON CONFLICT (id) DO UPDATE SET
  "applicationModule" = EXCLUDED."applicationModule";

INSERT INTO permission_methods (id, method)
SELECT md5('erp-seed/permission-method/' || method_name), method_name
FROM unnest(ARRAY['GET', 'POST', 'PUT', 'DELETE']) AS method_name
ON CONFLICT (id) DO UPDATE SET method = EXCLUDED.method;

INSERT INTO permissions
  ("userForeignId", "moduleForeignId", "permissionMethodForeignId", "isEnable")
SELECT
  md5('erp-seed/user/admin'),
  module.id,
  permission_method.id,
  true
FROM modules AS module
CROSS JOIN permission_methods AS permission_method
WHERE module.id IN (
  SELECT md5('erp-seed/module/' || module_name)
  FROM unnest(ARRAY[
    'ACCESS', 'CASHIER', 'COMPANY', 'INVOICE', 'ORDER', 'PARTNER', 'PRODUCT', 'IA'
  ]) AS module_name
)
AND permission_method.id IN (
  SELECT md5('erp-seed/permission-method/' || method_name)
  FROM unnest(ARRAY['GET', 'POST', 'PUT', 'DELETE']) AS method_name
)
AND (module."applicationModule" <> 'IA' OR permission_method.method = 'GET')
ON CONFLICT ("userForeignId", "moduleForeignId", "permissionMethodForeignId")
DO UPDATE SET "isEnable" = true;

INSERT INTO employments ("userForeignId", "branchForeignId", "isEnable")
SELECT md5('erp-seed/user/admin'), branch_id, true
FROM _seed_branches
ON CONFLICT ("userForeignId", "branchForeignId")
DO UPDATE SET "isEnable" = true;

INSERT INTO bank_accounts (id, bank, "branchForeignId")
SELECT md5('erp-seed/bank-account/' || branch_no),
       CASE WHEN branch_no % 3 = 1 THEN 'Banco do Brasil'
            WHEN branch_no % 3 = 2 THEN 'Caixa Econômica Federal'
            ELSE 'Banco do Nordeste' END,
       branch_id
FROM _seed_branches
ON CONFLICT (id) DO UPDATE SET
  bank = EXCLUDED.bank,
  "branchForeignId" = EXCLUDED."branchForeignId";

INSERT INTO deposits (id, name, "branchForeignId")
SELECT md5('erp-seed/deposit/' || branch_no), 'Estoque principal', branch_id
FROM _seed_branches
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  "branchForeignId" = EXCLUDED."branchForeignId";

INSERT INTO operations (id, name, "isInput")
VALUES
  (md5('erp-seed/operation/sale'), 'Venda de mercadoria', false),
  (md5('erp-seed/operation/purchase'), 'Compra de mercadoria', true),
  (md5('erp-seed/operation/return'), 'Devolução de venda', true)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  "isInput" = EXCLUDED."isInput";

INSERT INTO partner_types (id, name)
VALUES
  (md5('erp-seed/partner-type/client'), 'CLIENT'),
  (md5('erp-seed/partner-type/manufacturer'), 'MANUFACTOR'),
  (md5('erp-seed/partner-type/transporter'), 'TRANSPORTER'),
  (md5('erp-seed/partner-type/supplier'), 'SUPPLIER')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

INSERT INTO partners (
  id, name, "companyName", document, email, telephone, "cepCode", street,
  "homeNumber", state, city, neighborhood, "addressComplementInfo",
  "additionalAddressInfo", "isEnable"
)
SELECT
  md5('erp-seed/partner/' || partner_no),
  CASE
    WHEN partner_no <= 8 THEN 'Cliente Teste ' || partner_no
    WHEN partner_no <= 10 THEN 'Fabricante Teste ' || (partner_no - 8)
    WHEN partner_no <= 12 THEN 'Transportadora Teste ' || (partner_no - 10)
    ELSE 'Fornecedor Teste ' || (partner_no - 12)
  END,
  CASE
    WHEN partner_no <= 8 THEN 'Cliente Teste ' || partner_no || ' Ltda'
    WHEN partner_no <= 10 THEN 'Indústria Teste ' || (partner_no - 8) || ' S.A.'
    WHEN partner_no <= 12 THEN 'Logística Teste ' || (partner_no - 10) || ' Ltda'
    ELSE 'Fornecedor Teste ' || (partner_no - 12) || ' Ltda'
  END,
  lpad((10000000000000::bigint + partner_no)::text, 14, '0'),
  'parceiro' || partner_no || '@example.com',
  '8198' || lpad(partner_no::text, 7, '0'),
  '50000000',
  'Avenida de Testes',
  (100 + partner_no)::text,
  'PE',
  'Recife',
  'Centro',
  CASE WHEN partner_no % 2 = 0 THEN 'Sala ' || partner_no ELSE NULL END,
  'Registro criado pelo seed de desenvolvimento',
  true
FROM generate_series(1, 14) AS partner_no
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  "companyName" = EXCLUDED."companyName",
  document = EXCLUDED.document,
  email = EXCLUDED.email,
  telephone = EXCLUDED.telephone,
  "cepCode" = EXCLUDED."cepCode",
  street = EXCLUDED.street,
  "homeNumber" = EXCLUDED."homeNumber",
  state = EXCLUDED.state,
  city = EXCLUDED.city,
  neighborhood = EXCLUDED.neighborhood,
  "addressComplementInfo" = EXCLUDED."addressComplementInfo",
  "additionalAddressInfo" = EXCLUDED."additionalAddressInfo",
  "isEnable" = EXCLUDED."isEnable";

INSERT INTO partner_items (id, "partnerForeignId", "partnerTypeForeignId")
SELECT
  md5('erp-seed/partner-item/' || partner_no),
  md5('erp-seed/partner/' || partner_no),
  CASE
    WHEN partner_no <= 8 THEN md5('erp-seed/partner-type/client')
    WHEN partner_no <= 10 THEN md5('erp-seed/partner-type/manufacturer')
    WHEN partner_no <= 12 THEN md5('erp-seed/partner-type/transporter')
    ELSE md5('erp-seed/partner-type/supplier')
  END
FROM generate_series(1, 14) AS partner_no
ON CONFLICT (id) DO UPDATE SET
  "partnerForeignId" = EXCLUDED."partnerForeignId",
  "partnerTypeForeignId" = EXCLUDED."partnerTypeForeignId";

INSERT INTO product_types (id, type, "isSalable")
VALUES
  (md5('erp-seed/product-type/goods'), 'PRODUTO', true),
  (md5('erp-seed/product-type/service'), 'SERVIÇO', true),
  (md5('erp-seed/product-type/input'), 'INSUMO', false)
ON CONFLICT (id) DO UPDATE SET
  type = EXCLUDED.type,
  "isSalable" = EXCLUDED."isSalable";

INSERT INTO products (
  id, code, description, "manufactorCode", brand, observation, ncm,
  "isEnable", "manufactorForeignId", "productTypeForeignId", "companyForeignId"
)
SELECT
  md5('erp-seed/product/' || company_no || '/' || product_no),
  'C' || company_no || '-P' || lpad(product_no::text, 3, '0'),
  (ARRAY[
    'Notebook corporativo 15 polegadas',
    'Monitor LED 24 polegadas',
    'Teclado e mouse sem fio',
    'Cadeira ergonômica',
    'Impressora multifuncional'
  ])[product_no],
  'FAB-' || company_no || '-' || lpad(product_no::text, 3, '0'),
  CASE WHEN product_no <= 3 THEN 'TechPro' ELSE 'OfficeMais' END,
  'Produto para testes integrados de venda e faturamento',
  (ARRAY['84713012', '85285220', '84716053', '94013900', '84433111'])[product_no],
  true,
  md5('erp-seed/partner/' || (9 + ((product_no - 1) % 2))),
  md5('erp-seed/product-type/goods'),
  md5('erp-seed/company/' || company_no)
FROM generate_series(1, 3) AS company_no
CROSS JOIN generate_series(1, 5) AS product_no
ON CONFLICT (id) DO UPDATE SET
  code = EXCLUDED.code,
  description = EXCLUDED.description,
  "manufactorCode" = EXCLUDED."manufactorCode",
  brand = EXCLUDED.brand,
  observation = EXCLUDED.observation,
  ncm = EXCLUDED.ncm,
  "isEnable" = EXCLUDED."isEnable",
  "manufactorForeignId" = EXCLUDED."manufactorForeignId",
  "productTypeForeignId" = EXCLUDED."productTypeForeignId",
  "companyForeignId" = EXCLUDED."companyForeignId";

INSERT INTO taxs (
  id, "aliquotaIcms", "aliquotaIpi", "productOrigin", "taxConfiguration",
  "productForeignId"
)
SELECT
  md5('erp-seed/tax/' || company_no || '/' || product_no),
  CASE WHEN product_no % 2 = 0 THEN 18.0 ELSE 12.0 END,
  CASE WHEN product_no IN (1, 2, 5) THEN 5.0 ELSE 0.0 END,
  '0',
  '00',
  md5('erp-seed/product/' || company_no || '/' || product_no)
FROM generate_series(1, 3) AS company_no
CROSS JOIN generate_series(1, 5) AS product_no
ON CONFLICT (id) DO UPDATE SET
  "aliquotaIcms" = EXCLUDED."aliquotaIcms",
  "aliquotaIpi" = EXCLUDED."aliquotaIpi",
  "productOrigin" = EXCLUDED."productOrigin",
  "taxConfiguration" = EXCLUDED."taxConfiguration",
  "productForeignId" = EXCLUDED."productForeignId";

INSERT INTO sellers (id, name, document, email, telephone, "isEnable")
SELECT
  md5('erp-seed/seller/' || seller_no),
  'Vendedor ' || seller_no,
  lpad((20000000000::bigint + seller_no)::text, 11, '0'),
  'vendedor' || seller_no || '@ximcot.local',
  '8197' || lpad(seller_no::text, 7, '0'),
  true
FROM generate_series(1, 5) AS seller_no
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  document = EXCLUDED.document,
  email = EXCLUDED.email,
  telephone = EXCLUDED.telephone,
  "isEnable" = EXCLUDED."isEnable";

CREATE TEMP TABLE _seed_orders AS
SELECT
  branch.branch_no,
  branch.company_no,
  branch.branch_id,
  branch.branch_order,
  sale_no,
  ((branch.branch_no - 1) * 4 + sale_no) AS sale_index,
  md5('erp-seed/order/' || branch.branch_no || '/' || sale_no) AS order_id,
  (company_no * 10000 + branch.branch_order * 100 + sale_no) AS order_number
FROM _seed_branches AS branch
CROSS JOIN generate_series(1, 4) AS sale_no;

INSERT INTO orders (
  id, "orderNumber", "sellerForeignId", "clientForeignId",
  "operationForeignId", "branchForeignId"
)
SELECT
  order_id,
  order_number,
  md5('erp-seed/seller/' || (1 + ((sale_index - 1) % 5))),
  md5('erp-seed/partner/' || (1 + ((sale_index - 1) % 8))),
  md5('erp-seed/operation/sale'),
  branch_id
FROM _seed_orders
ON CONFLICT (id) DO UPDATE SET
  "orderNumber" = EXCLUDED."orderNumber",
  "sellerForeignId" = EXCLUDED."sellerForeignId",
  "clientForeignId" = EXCLUDED."clientForeignId",
  "operationForeignId" = EXCLUDED."operationForeignId",
  "branchForeignId" = EXCLUDED."branchForeignId";

CREATE TEMP TABLE _seed_order_items AS
SELECT
  seed_order.*,
  item_no,
  (1 + ((sale_no + item_no - 2) % 5)) AS product_no,
  (1 + ((sale_index + item_no) % 3)) AS quantity,
  (ARRAY[3299.90, 899.90, 249.90, 1299.90, 1899.90])[
    1 + ((sale_no + item_no - 2) % 5)
  ]::real AS selling_price,
  CASE WHEN (sale_index + item_no) % 4 = 0 THEN 50.0 ELSE 0.0 END::real AS discount,
  md5('erp-seed/order-item/' || branch_no || '/' || sale_no || '/' || item_no) AS item_id
FROM _seed_orders AS seed_order
CROSS JOIN generate_series(1, 3) AS item_no;

INSERT INTO order_items (
  id, "orderForeignId", "sellingPrice", discount, quantity, "productForeignId"
)
SELECT
  item_id,
  order_id,
  selling_price,
  discount,
  quantity,
  md5('erp-seed/product/' || company_no || '/' || product_no)
FROM _seed_order_items
ON CONFLICT (id) DO UPDATE SET
  "orderForeignId" = EXCLUDED."orderForeignId",
  "sellingPrice" = EXCLUDED."sellingPrice",
  discount = EXCLUDED.discount,
  quantity = EXCLUDED.quantity,
  "productForeignId" = EXCLUDED."productForeignId";

INSERT INTO invoices (
  id, "invoiceNumber", freight_type, "orderForeignId", "operationForeignId",
  "partnerForeignId", "transporterForeignId", "branchForeignId"
)
SELECT
  md5('erp-seed/invoice/' || branch_no || '/' || sale_no),
  50000 + sale_index,
  CASE WHEN sale_index % 2 = 0 THEN 'CIF' ELSE 'FOB' END,
  order_id,
  md5('erp-seed/operation/sale'),
  md5('erp-seed/partner/' || (1 + ((sale_index - 1) % 8))),
  md5('erp-seed/partner/' || (11 + ((sale_index - 1) % 2))),
  branch_id
FROM _seed_orders
ON CONFLICT (id) DO UPDATE SET
  "invoiceNumber" = EXCLUDED."invoiceNumber",
  freight_type = EXCLUDED.freight_type,
  "orderForeignId" = EXCLUDED."orderForeignId",
  "operationForeignId" = EXCLUDED."operationForeignId",
  "partnerForeignId" = EXCLUDED."partnerForeignId",
  "transporterForeignId" = EXCLUDED."transporterForeignId",
  "branchForeignId" = EXCLUDED."branchForeignId";

INSERT INTO invoice_items (
  id, "invoiceForeignId", quantity, "unitPrice", icms, ipi,
  "depositForeignId", "productForeignId"
)
SELECT
  md5('erp-seed/invoice-item/' || branch_no || '/' || sale_no || '/' || item_no),
  md5('erp-seed/invoice/' || branch_no || '/' || sale_no),
  quantity,
  selling_price - discount,
  round(((selling_price - discount) * quantity *
    CASE WHEN product_no % 2 = 0 THEN 0.18 ELSE 0.12 END)::numeric, 2)::real,
  round(((selling_price - discount) * quantity *
    CASE WHEN product_no IN (1, 2, 5) THEN 0.05 ELSE 0 END)::numeric, 2)::real,
  md5('erp-seed/deposit/' || branch_no),
  md5('erp-seed/product/' || company_no || '/' || product_no)
FROM _seed_order_items
ON CONFLICT (id) DO UPDATE SET
  "invoiceForeignId" = EXCLUDED."invoiceForeignId",
  quantity = EXCLUDED.quantity,
  "unitPrice" = EXCLUDED."unitPrice",
  icms = EXCLUDED.icms,
  ipi = EXCLUDED.ipi,
  "depositForeignId" = EXCLUDED."depositForeignId",
  "productForeignId" = EXCLUDED."productForeignId";

INSERT INTO payment_methods (id, method)
VALUES
  (md5('erp-seed/payment-method/cash'), 'DINHEIRO'),
  (md5('erp-seed/payment-method/pix'), 'PIX'),
  (md5('erp-seed/payment-method/credit-card'), 'CARTÃO DE CRÉDITO'),
  (md5('erp-seed/payment-method/boleto'), 'BOLETO BANCÁRIO')
ON CONFLICT (id) DO UPDATE SET method = EXCLUDED.method;

INSERT INTO transaction_methods (id, name, "isIncome", "isNegative")
VALUES
  (md5('erp-seed/transaction-method/opening'), 'ABERTURA DE CAIXA', true, false),
  (md5('erp-seed/transaction-method/sale'), 'RECEBIMENTO DE VENDA', true, false),
  (md5('erp-seed/transaction-method/supply'), 'SUPRIMENTO', true, false),
  (md5('erp-seed/transaction-method/withdrawal'), 'SANGRIA', false, true)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  "isIncome" = EXCLUDED."isIncome",
  "isNegative" = EXCLUDED."isNegative";

INSERT INTO cashier_sessions (
  id, "openInstant", "closeInstant", money, "branchForeignId", "userForeignId"
)
SELECT
  md5('erp-seed/cashier-session/' || branch_no),
  '2026-11-' || lpad((10 + branch_no)::text, 2, '0') || 'T08:00:00-03:00',
  CASE WHEN branch_no <= 5
       THEN '2026-11-' || lpad((10 + branch_no)::text, 2, '0') || 'T18:00:00-03:00'
       ELSE NULL END,
  250.0,
  branch_id,
  md5('erp-seed/user/admin')
FROM _seed_branches
ON CONFLICT (id) DO UPDATE SET
  "openInstant" = EXCLUDED."openInstant",
  "closeInstant" = EXCLUDED."closeInstant",
  money = EXCLUDED.money,
  "branchForeignId" = EXCLUDED."branchForeignId",
  "userForeignId" = EXCLUDED."userForeignId";

INSERT INTO cashier_transactions (
  id, instant, value, "cashierSessionForeignId", "transactionTypeForeignId"
)
SELECT
  md5('erp-seed/cashier-transaction/' || branch_no || '/' || transaction_no),
  '2026-11-' || lpad((10 + branch_no)::text, 2, '0') ||
    CASE transaction_no WHEN 1 THEN 'T08:00:00-03:00'
                        WHEN 2 THEN 'T11:30:00-03:00'
                        ELSE 'T16:15:00-03:00' END,
  CASE transaction_no WHEN 1 THEN 250.0 WHEN 2 THEN 500.0 ELSE 100.0 END,
  md5('erp-seed/cashier-session/' || branch_no),
  CASE transaction_no
    WHEN 1 THEN md5('erp-seed/transaction-method/opening')
    WHEN 2 THEN md5('erp-seed/transaction-method/supply')
    ELSE md5('erp-seed/transaction-method/withdrawal')
  END
FROM _seed_branches
CROSS JOIN generate_series(1, 3) AS transaction_no
ON CONFLICT (id) DO UPDATE SET
  instant = EXCLUDED.instant,
  value = EXCLUDED.value,
  "cashierSessionForeignId" = EXCLUDED."cashierSessionForeignId",
  "transactionTypeForeignId" = EXCLUDED."transactionTypeForeignId";

INSERT INTO payments (
  id, "totalValue", "cashierSessionForeignId", "invoiceForeignId",
  "bankAccountForeignId", "branchForeignId"
)
SELECT
  md5('erp-seed/payment/' || seed_order.branch_no || '/' || seed_order.sale_no),
  round(sum((item.selling_price - item.discount) * item.quantity)::numeric, 2)::real,
  md5('erp-seed/cashier-session/' || seed_order.branch_no),
  md5('erp-seed/invoice/' || seed_order.branch_no || '/' || seed_order.sale_no),
  md5('erp-seed/bank-account/' || seed_order.branch_no),
  seed_order.branch_id
FROM _seed_orders AS seed_order
JOIN _seed_order_items AS item ON item.order_id = seed_order.order_id
GROUP BY seed_order.branch_no, seed_order.sale_no, seed_order.branch_id
ON CONFLICT (id) DO UPDATE SET
  "totalValue" = EXCLUDED."totalValue",
  "cashierSessionForeignId" = EXCLUDED."cashierSessionForeignId",
  "invoiceForeignId" = EXCLUDED."invoiceForeignId",
  "bankAccountForeignId" = EXCLUDED."bankAccountForeignId",
  "branchForeignId" = EXCLUDED."branchForeignId";

INSERT INTO payment_items (
  id, "paymentForeignId", "paymentDate", "installmentPrice", "isPaid",
  "paymentMethodForeignId"
)
SELECT
  md5('erp-seed/payment-item/' || seed_order.branch_no || '/' || seed_order.sale_no || '/' || installment_no),
  md5('erp-seed/payment/' || seed_order.branch_no || '/' || seed_order.sale_no),
  ('2026-11-20'::date + ((installment_no - 1) * interval '30 days'))::date::text,
  round((payment."totalValue" / 2.0)::numeric, 2)::real,
  CASE WHEN installment_no = 1 OR seed_order.sale_index % 3 <> 0 THEN 'true' ELSE 'false' END,
  CASE
    WHEN seed_order.sale_index % 4 = 0 THEN md5('erp-seed/payment-method/boleto')
    WHEN seed_order.sale_index % 3 = 0 THEN md5('erp-seed/payment-method/credit-card')
    WHEN seed_order.sale_index % 2 = 0 THEN md5('erp-seed/payment-method/pix')
    ELSE md5('erp-seed/payment-method/cash')
  END
FROM _seed_orders AS seed_order
JOIN payments AS payment
  ON payment.id = md5('erp-seed/payment/' || seed_order.branch_no || '/' || seed_order.sale_no)
CROSS JOIN generate_series(1, 2) AS installment_no
ON CONFLICT (id) DO UPDATE SET
  "paymentForeignId" = EXCLUDED."paymentForeignId",
  "paymentDate" = EXCLUDED."paymentDate",
  "installmentPrice" = EXCLUDED."installmentPrice",
  "isPaid" = EXCLUDED."isPaid",
  "paymentMethodForeignId" = EXCLUDED."paymentMethodForeignId";

COMMIT;
