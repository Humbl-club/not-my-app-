SET session_replication_role = replica;

--
-- PostgreSQL database dump
--

-- Dumped from database version 17.4
-- Dumped by pg_dump version 17.4

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: audit_log_entries; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."audit_log_entries" ("instance_id", "id", "payload", "created_at", "ip_address") VALUES
	('00000000-0000-0000-0000-000000000000', 'c85ae568-31a8-4fb9-9f71-f97cf500f305', '{"action":"user_signedup","actor_id":"5981dfa9-3cab-4e5b-91cb-300ed5acf6e7","actor_username":"test@example.com","actor_via_sso":false,"log_type":"team","traits":{"provider":"email"}}', '2025-08-27 21:18:41.795209+00', ''),
	('00000000-0000-0000-0000-000000000000', 'eb90d458-2e06-4f7f-b50c-6d31519d2c84', '{"action":"login","actor_id":"5981dfa9-3cab-4e5b-91cb-300ed5acf6e7","actor_username":"test@example.com","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2025-08-27 21:18:41.801875+00', ''),
	('00000000-0000-0000-0000-000000000000', 'f13fc094-3fe5-4062-8fab-fbcfdf503e81', '{"action":"user_repeated_signup","actor_id":"5981dfa9-3cab-4e5b-91cb-300ed5acf6e7","actor_username":"test@example.com","actor_via_sso":false,"log_type":"user","traits":{"provider":"email"}}', '2025-08-27 21:19:40.503309+00', '');


--
-- Data for Name: flow_state; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: users; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."users" ("instance_id", "id", "aud", "role", "email", "encrypted_password", "email_confirmed_at", "invited_at", "confirmation_token", "confirmation_sent_at", "recovery_token", "recovery_sent_at", "email_change_token_new", "email_change", "email_change_sent_at", "last_sign_in_at", "raw_app_meta_data", "raw_user_meta_data", "is_super_admin", "created_at", "updated_at", "phone", "phone_confirmed_at", "phone_change", "phone_change_token", "phone_change_sent_at", "email_change_token_current", "email_change_confirm_status", "banned_until", "reauthentication_token", "reauthentication_sent_at", "is_sso_user", "deleted_at", "is_anonymous") VALUES
	('00000000-0000-0000-0000-000000000000', '5981dfa9-3cab-4e5b-91cb-300ed5acf6e7', 'authenticated', 'authenticated', 'test@example.com', '$2a$10$8a5aRDLpufDI00sBEkr62.sGCXbxxyW0iTxFlcUWVJx0HvbN94DpO', '2025-08-27 21:18:41.799447+00', NULL, '', NULL, '', NULL, '', '', NULL, '2025-08-27 21:18:41.802233+00', '{"provider": "email", "providers": ["email"]}', '{"sub": "5981dfa9-3cab-4e5b-91cb-300ed5acf6e7", "email": "test@example.com", "email_verified": true, "phone_verified": false}', NULL, '2025-08-27 21:18:41.781213+00', '2025-08-27 21:18:41.809502+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, false);


--
-- Data for Name: identities; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."identities" ("provider_id", "user_id", "identity_data", "provider", "last_sign_in_at", "created_at", "updated_at", "id") VALUES
	('5981dfa9-3cab-4e5b-91cb-300ed5acf6e7', '5981dfa9-3cab-4e5b-91cb-300ed5acf6e7', '{"sub": "5981dfa9-3cab-4e5b-91cb-300ed5acf6e7", "email": "test@example.com", "email_verified": false, "phone_verified": false}', 'email', '2025-08-27 21:18:41.792792+00', '2025-08-27 21:18:41.792847+00', '2025-08-27 21:18:41.792847+00', '4ae3a9fa-9d26-4c7b-b1f9-dc83c35992af');


--
-- Data for Name: instances; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: sessions; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."sessions" ("id", "user_id", "created_at", "updated_at", "factor_id", "aal", "not_after", "refreshed_at", "user_agent", "ip", "tag") VALUES
	('cf13e698-1dd4-4d22-9e92-ffd212c7ebcc', '5981dfa9-3cab-4e5b-91cb-300ed5acf6e7', '2025-08-27 21:18:41.802319+00', '2025-08-27 21:18:41.802319+00', NULL, 'aal1', NULL, NULL, 'node', '172.19.0.1', NULL);


--
-- Data for Name: mfa_amr_claims; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."mfa_amr_claims" ("session_id", "created_at", "updated_at", "authentication_method", "id") VALUES
	('cf13e698-1dd4-4d22-9e92-ffd212c7ebcc', '2025-08-27 21:18:41.809815+00', '2025-08-27 21:18:41.809815+00', 'password', 'b77ce067-7f2a-4175-8d04-8ec7294d4483');


--
-- Data for Name: mfa_factors; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: mfa_challenges; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: one_time_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."refresh_tokens" ("instance_id", "id", "token", "user_id", "revoked", "created_at", "updated_at", "parent", "session_id") VALUES
	('00000000-0000-0000-0000-000000000000', 1, 'lv5cya7wo3cw', '5981dfa9-3cab-4e5b-91cb-300ed5acf6e7', false, '2025-08-27 21:18:41.805672+00', '2025-08-27 21:18:41.805672+00', NULL, 'cf13e698-1dd4-4d22-9e92-ffd212c7ebcc');


--
-- Data for Name: sso_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: saml_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: saml_relay_states; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: sso_domains; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: admin_users; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."admin_users" ("id", "created_at", "updated_at", "email", "role", "last_login", "login_count", "preferences", "is_active") VALUES
	('365d17fa-eab0-48f2-95b9-ca5578da9f68', '2025-08-27 10:11:41.82387+00', '2025-08-27 10:11:41.82387+00', 'admin@uketa.gov.uk', 'super_admin', NULL, 0, '{}', true),
	('7254b313-1b18-43cc-97e1-5e333185318e', '2025-08-27 10:11:41.82387+00', '2025-08-27 10:11:41.82387+00', 'support@uketa.gov.uk', 'admin', NULL, 0, '{}', true),
	('94aa9033-616f-4cab-af0e-a6990f9f7faa', '2025-08-27 22:56:16.413026+00', '2025-08-27 23:03:07.071127+00', 'admin@uketa.local', 'super_admin', NULL, 0, '{"theme": "light", "notifications": true, "items_per_page": 10}', true);


--
-- Data for Name: applications; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."applications" ("id", "created_at", "updated_at", "submitted_at", "reference_number", "user_email", "user_id", "status", "application_type", "payment_status", "payment_intent_id", "payment_amount", "application_data", "metadata", "ip_address", "user_agent", "security_code", "secure_reference", "eta_issued", "eta_issued_at", "eta_documents") VALUES
	('fd5649bd-3b33-4dda-b90c-8a562cabff18', '2025-08-27 10:19:55.372035+00', '2025-08-27 21:36:58.332818+00', NULL, 'UK24TEST004', 'sarah.wilson@example.com', NULL, 'draft', 'single', 'pending', NULL, 42, '{}', '{}', NULL, NULL, '925604', 'UK-2025-B617-FCA5-52', false, NULL, NULL),
	('d31d46e1-60d1-4223-b1d5-0f0fb0357248', '2025-08-27 10:20:14.210204+00', '2025-08-27 21:36:58.332818+00', '2025-08-27 10:20:14.182+00', 'UK24TEST001', 'john.doe@example.com', NULL, 'submitted', 'single', 'paid', NULL, 42, '{}', '{}', NULL, NULL, '270350', 'UK-2025-C889-CA21-93', false, NULL, NULL),
	('a2f44c3c-0dba-4ea4-9940-db2e96c3b4bc', '2025-08-27 10:20:14.237333+00', '2025-08-27 21:36:58.332818+00', '2025-08-26 10:20:14.182+00', 'UK24TEST002', 'jane.smith@example.com', NULL, 'processing', 'group', 'paid', NULL, 84, '{}', '{}', NULL, NULL, '743623', 'UK-2025-8A4A-C683-04', false, NULL, NULL),
	('9980be81-0d02-4bca-b984-b1ec50c968b2', '2025-08-27 10:20:14.259334+00', '2025-08-27 21:36:58.332818+00', '2025-08-25 10:20:14.182+00', 'UK24TEST003', 'robert.jones@example.com', NULL, 'approved', 'single', 'paid', NULL, 42, '{}', '{}', NULL, NULL, '935429', 'UK-2025-FC7D-E0DF-90', false, NULL, NULL),
	('e4b2ae78-bfad-4935-ad69-8abe820956fa', '2025-08-27 10:20:14.279916+00', '2025-08-27 21:36:58.332818+00', '2025-08-24 10:20:14.182+00', 'UK24TEST005', 'mike.brown@example.com', NULL, 'rejected', 'single', 'paid', NULL, 42, '{}', '{}', NULL, NULL, '289861', 'UK-2025-2C98-0F6B-17', false, NULL, NULL),
	('cd96ce09-2c55-4ae2-bc31-6d988297cf0f', '2025-08-25 09:15:00+00', '2025-08-25 10:30:00+00', '2025-08-25 10:30:00+00', 'UK2025DEMO0001A7', 'john.smith@email.com', NULL, 'submitted', 'single', 'paid', NULL, 39, '{}', '{}', NULL, NULL, '814430', 'UK-2025-B094-87A6-73', false, NULL, NULL),
	('af54d1ab-e73c-42d7-8975-7fe6499f9043', '2025-08-26 13:45:00+00', '2025-08-26 16:30:00+00', '2025-08-26 14:20:00+00', 'UK2025DEMO0002B3', 'family.jones@email.com', NULL, 'processing', 'group', 'paid', NULL, 117, '{}', '{}', NULL, NULL, '458971', 'UK-2025-2A20-7683-41', false, NULL, NULL),
	('3212f9e4-b732-4698-9b4c-8d76590f14e5', '2025-08-24 11:20:00+00', '2025-08-27 09:15:00+00', '2025-08-24 11:45:00+00', 'UK2025DEMO0003C9', 'sarah.wilson@email.com', NULL, 'approved', 'single', 'paid', NULL, 39, '{}', '{}', NULL, NULL, '282865', 'UK-2025-4A82-0833-01', false, NULL, NULL),
	('3c61c117-3517-4afe-97c7-65f2e866d212', '2025-08-23 15:45:00+00', '2025-08-27 08:20:00+00', '2025-08-23 16:30:00+00', 'UK2025DEMO0004D1', 'invalid.photo@email.com', NULL, 'rejected', 'single', 'paid', NULL, 39, '{}', '{}', NULL, NULL, '310511', 'UK-2025-4639-F0FF-56', false, NULL, NULL),
	('313d1902-9d6f-4477-9a27-3778f92de339', '2025-08-27 20:30:00+00', '2025-08-27 20:45:00+00', NULL, 'UK2025DEMO0005E5', 'incomplete.app@email.com', NULL, 'draft', 'single', 'pending', NULL, 0, '{}', '{}', NULL, NULL, '963988', 'UK-2025-8C4F-E5A0-93', false, NULL, NULL),
	('81a13840-8afd-42af-83f5-631e1ff720fd', '2025-08-27 23:55:22.957856+00', '2025-08-27 23:55:22.957856+00', '2025-08-27 23:55:22.953+00', 'UK2025TEST0827LGUMU0', 'alice.testuser@example.com', NULL, 'submitted', 'single', 'paid', NULL, 3900, '{"metadata": {"type": "single", "language": "en", "startedAt": "2025-08-27T23:55:22.911Z"}, "applicants": [{"email": "alice.testuser@example.com", "phone": "+1555000123", "hasJob": "yes", "address": {"city": "Test City", "line1": "123 Test Street", "country": "US", "postalCode": "12345"}, "jobTitle": "Software Engineer", "lastName": "TestUser", "firstName": "Alice", "dateOfBirth": "1990-05-15", "nationality": "US", "passportPhoto": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "personalPhoto": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "passportNumber": "US987654321", "passportIssueDate": "2020-03-10", "passportExpiryDate": "2030-03-10", "passportPhotoScore": 78, "personalPhotoScore": 82, "hasCriminalConvictions": "no", "hasWarCrimesConvictions": "no"}], "submission_source": "test_integration"}', '{}', NULL, NULL, '636541', 'UK-2025-069C-4A6C-96', false, NULL, NULL);


--
-- Data for Name: applicants; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."applicants" ("id", "created_at", "updated_at", "application_id", "applicant_number", "title", "first_name", "middle_name", "last_name", "date_of_birth", "gender", "nationality", "email", "phone", "address_line_1", "address_line_2", "city", "state_province", "postal_code", "country", "passport_number", "passport_issue_date", "passport_expiry_date", "passport_issuing_country", "arrival_date", "departure_date", "purpose_of_visit", "accommodation_address", "emergency_contact_name", "emergency_contact_phone", "emergency_contact_relationship", "additional_data", "status", "documents_verified", "eta_status", "eta_number", "eta_issued_at") VALUES
	('d1c733fa-0214-45ed-940a-fb39a108ed68', '2025-08-27 23:03:07.053852+00', '2025-08-27 23:03:07.053852+00', 'cd96ce09-2c55-4ae2-bc31-6d988297cf0f', 1, NULL, 'John', NULL, 'Smith', '1985-03-15', NULL, 'US', 'john.smith@email.com', '+1234567890', NULL, NULL, NULL, NULL, NULL, NULL, 'US123456789', '2020-01-15', '2030-01-15', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{}', 'complete', false, NULL, NULL, NULL),
	('5e1809b0-f542-48f4-b3cc-be858de996ac', '2025-08-27 23:03:07.053852+00', '2025-08-27 23:03:07.053852+00', 'af54d1ab-e73c-42d7-8975-7fe6499f9043', 1, NULL, 'Robert', NULL, 'Jones', '1978-07-22', NULL, 'CA', 'robert.jones@email.com', '+1987654321', NULL, NULL, NULL, NULL, NULL, NULL, 'CA987654321', '2019-05-10', '2029-05-10', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{}', 'complete', false, NULL, NULL, NULL),
	('f23d49b8-8fcd-4a33-9f07-8b6090fba46c', '2025-08-27 23:03:07.053852+00', '2025-08-27 23:03:07.053852+00', 'af54d1ab-e73c-42d7-8975-7fe6499f9043', 2, NULL, 'Lisa', NULL, 'Jones', '1982-11-08', NULL, 'CA', 'lisa.jones@email.com', '+1987654322', NULL, NULL, NULL, NULL, NULL, NULL, 'CA876543210', '2019-05-12', '2029-05-12', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{}', 'complete', false, NULL, NULL, NULL),
	('bad4a100-a935-40ae-9891-4c6a219ea06d', '2025-08-27 23:03:07.053852+00', '2025-08-27 23:03:07.053852+00', 'af54d1ab-e73c-42d7-8975-7fe6499f9043', 3, NULL, 'Emma', NULL, 'Jones', '2010-02-14', NULL, 'CA', 'family.jones@email.com', '+1987654321', NULL, NULL, NULL, NULL, NULL, NULL, 'CA765432109', '2020-03-01', '2025-03-01', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{}', 'complete', false, NULL, NULL, NULL),
	('1c798873-d6ce-4025-bfb0-e4ac8b1dbc1c', '2025-08-27 23:03:07.053852+00', '2025-08-27 23:03:07.053852+00', '3212f9e4-b732-4698-9b4c-8d76590f14e5', 1, NULL, 'Sarah', NULL, 'Wilson', '1992-09-03', NULL, 'AU', 'sarah.wilson@email.com', '+61123456789', NULL, NULL, NULL, NULL, NULL, NULL, 'AU345678901', '2021-08-20', '2031-08-20', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{}', 'complete', false, NULL, NULL, NULL),
	('32c3f414-8f34-4f25-b6e3-32828b58c2af', '2025-08-27 23:03:07.053852+00', '2025-08-27 23:03:07.053852+00', '3c61c117-3517-4afe-97c7-65f2e866d212', 1, NULL, 'Michael', NULL, 'Brown', '1988-12-25', NULL, 'NZ', 'invalid.photo@email.com', '+64987654321', NULL, NULL, NULL, NULL, NULL, NULL, 'NZ456789012', '2018-06-15', '2028-06-15', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{}', 'complete', false, NULL, NULL, NULL),
	('b806c32e-44df-41a0-b7ba-21a1f93858b7', '2025-08-27 23:03:07.053852+00', '2025-08-27 23:03:07.053852+00', '313d1902-9d6f-4477-9a27-3778f92de339', 1, NULL, 'David', NULL, 'Garcia', '1990-04-18', NULL, 'US', 'incomplete.app@email.com', '+1555123456', NULL, NULL, NULL, NULL, NULL, NULL, 'US567890123', '2022-01-10', '2032-01-10', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{}', 'incomplete', false, NULL, NULL, NULL),
	('25e34347-591a-44f9-9a4f-e5b56d8a010e', '2025-08-27 23:55:23.012665+00', '2025-08-27 23:55:23.012665+00', '81a13840-8afd-42af-83f5-631e1ff720fd', 1, NULL, 'Alice', NULL, 'TestUser', '1990-05-15', NULL, 'US', 'alice.testuser@example.com', '+1555000123', NULL, NULL, NULL, NULL, NULL, NULL, 'US987654321', '2020-03-10', '2030-03-10', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '{}', 'complete', false, NULL, NULL, NULL);


--
-- Data for Name: application_access_logs; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: application_logs; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: eta_documents; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: client_documents; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: document_downloads; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: documents; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."documents" ("id", "created_at", "updated_at", "application_id", "applicant_id", "document_type", "file_name", "file_path", "file_size", "mime_type", "verification_status", "verification_notes", "verified_by", "verified_at", "upload_ip", "metadata") VALUES
	('33323db3-53c8-4b65-a60f-0fd4312f03a1', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', 'cd96ce09-2c55-4ae2-bc31-6d988297cf0f', 'd1c733fa-0214-45ed-940a-fb39a108ed68', 'passport', 'UK2025DEMO0001A7_John_Smith_passport.jpg', '/documents/cd96ce09-2c55-4ae2-bc31-6d988297cf0f/d1c733fa-0214-45ed-940a-fb39a108ed68/passport.jpg', 406316, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "passport_john.jpg", "quality_score": 85}'),
	('dc566293-c2bb-4a8f-a153-acdcac7a17da', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', 'cd96ce09-2c55-4ae2-bc31-6d988297cf0f', 'd1c733fa-0214-45ed-940a-fb39a108ed68', 'photo', 'UK2025DEMO0001A7_John_Smith_personal.jpg', '/documents/cd96ce09-2c55-4ae2-bc31-6d988297cf0f/d1c733fa-0214-45ed-940a-fb39a108ed68/personal.jpg', 397162, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "photo_john.jpg", "quality_score": 74}'),
	('6836b1c9-39dd-4764-beaa-bf67481fbf48', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', 'af54d1ab-e73c-42d7-8975-7fe6499f9043', '5e1809b0-f542-48f4-b3cc-be858de996ac', 'passport', 'UK2025DEMO0002B3_Robert_Jones_passport.jpg', '/documents/af54d1ab-e73c-42d7-8975-7fe6499f9043/5e1809b0-f542-48f4-b3cc-be858de996ac/passport.jpg', 180114, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "passport_robert.jpg", "quality_score": 92}'),
	('64e36fa9-99b8-4654-a8f9-d297a4bf2c92', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', 'af54d1ab-e73c-42d7-8975-7fe6499f9043', '5e1809b0-f542-48f4-b3cc-be858de996ac', 'photo', 'UK2025DEMO0002B3_Robert_Jones_personal.jpg', '/documents/af54d1ab-e73c-42d7-8975-7fe6499f9043/5e1809b0-f542-48f4-b3cc-be858de996ac/personal.jpg', 262164, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "photo_robert.jpg", "quality_score": 90}'),
	('ff4fcbe4-bf55-465c-8d01-4c30c3cb0e54', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', 'af54d1ab-e73c-42d7-8975-7fe6499f9043', 'f23d49b8-8fcd-4a33-9f07-8b6090fba46c', 'passport', 'UK2025DEMO0002B3_Lisa_Jones_passport.jpg', '/documents/af54d1ab-e73c-42d7-8975-7fe6499f9043/f23d49b8-8fcd-4a33-9f07-8b6090fba46c/passport.jpg', 466638, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "passport_lisa.jpg", "quality_score": 82}'),
	('30b0380d-8c82-4da5-ac79-0c39986dcdee', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', 'af54d1ab-e73c-42d7-8975-7fe6499f9043', 'f23d49b8-8fcd-4a33-9f07-8b6090fba46c', 'photo', 'UK2025DEMO0002B3_Lisa_Jones_personal.jpg', '/documents/af54d1ab-e73c-42d7-8975-7fe6499f9043/f23d49b8-8fcd-4a33-9f07-8b6090fba46c/personal.jpg', 368442, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "photo_lisa.jpg", "quality_score": 81}'),
	('974e5023-3b01-4e6e-a9b0-62b15f18a935', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', 'af54d1ab-e73c-42d7-8975-7fe6499f9043', 'bad4a100-a935-40ae-9891-4c6a219ea06d', 'passport', 'UK2025DEMO0002B3_Emma_Jones_passport.jpg', '/documents/af54d1ab-e73c-42d7-8975-7fe6499f9043/bad4a100-a935-40ae-9891-4c6a219ea06d/passport.jpg', 302077, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "passport_emma.jpg", "quality_score": 88}'),
	('e896676e-e4d8-477b-a2d6-ce426342baa9', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', 'af54d1ab-e73c-42d7-8975-7fe6499f9043', 'bad4a100-a935-40ae-9891-4c6a219ea06d', 'photo', 'UK2025DEMO0002B3_Emma_Jones_personal.jpg', '/documents/af54d1ab-e73c-42d7-8975-7fe6499f9043/bad4a100-a935-40ae-9891-4c6a219ea06d/personal.jpg', 215987, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "photo_emma.jpg", "quality_score": 90}'),
	('9ffcc606-6746-4c98-97e5-c9371db87fd1', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', '3212f9e4-b732-4698-9b4c-8d76590f14e5', '1c798873-d6ce-4025-bfb0-e4ac8b1dbc1c', 'passport', 'UK2025DEMO0003C9_Sarah_Wilson_passport.jpg', '/documents/3212f9e4-b732-4698-9b4c-8d76590f14e5/1c798873-d6ce-4025-bfb0-e4ac8b1dbc1c/passport.jpg', 349853, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "passport_sarah.jpg", "quality_score": 81}'),
	('b5e8c4eb-c443-4996-afd8-63038ce65849', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', '3212f9e4-b732-4698-9b4c-8d76590f14e5', '1c798873-d6ce-4025-bfb0-e4ac8b1dbc1c', 'photo', 'UK2025DEMO0003C9_Sarah_Wilson_personal.jpg', '/documents/3212f9e4-b732-4698-9b4c-8d76590f14e5/1c798873-d6ce-4025-bfb0-e4ac8b1dbc1c/personal.jpg', 505300, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "photo_sarah.jpg", "quality_score": 81}'),
	('fd2bd3fe-b1da-4b2c-abe8-b2a309170a52', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', '3c61c117-3517-4afe-97c7-65f2e866d212', '32c3f414-8f34-4f25-b6e3-32828b58c2af', 'passport', 'UK2025DEMO0004D1_Michael_Brown_passport.jpg', '/documents/3c61c117-3517-4afe-97c7-65f2e866d212/32c3f414-8f34-4f25-b6e3-32828b58c2af/passport.jpg', 572507, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "passport_michael.jpg", "quality_score": 83}'),
	('4e33884f-92f7-462e-bac4-0753152c478b', '2025-08-27 23:03:36.784081+00', '2025-08-27 23:03:36.784081+00', '3c61c117-3517-4afe-97c7-65f2e866d212', '32c3f414-8f34-4f25-b6e3-32828b58c2af', 'photo', 'UK2025DEMO0004D1_Michael_Brown_personal.jpg', '/documents/3c61c117-3517-4afe-97c7-65f2e866d212/32c3f414-8f34-4f25-b6e3-32828b58c2af/personal.jpg', 461015, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"analysis": {"resolution": "800x600", "face_detected": true, "background_check": "passed"}, "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:03:36.765Z", "original_name": "photo_michael.jpg", "quality_score": 82}'),
	('f7fee49d-2d21-43a3-b732-efce0d4314f6', '2025-08-27 23:55:23.019715+00', '2025-08-27 23:55:23.019715+00', '81a13840-8afd-42af-83f5-631e1ff720fd', '25e34347-591a-44f9-9a4f-e5b56d8a010e', 'passport', 'UK2025TEST0827LGUMU0_Alice_TestUser_passport.jpg', '/documents/81a13840-8afd-42af-83f5-631e1ff720fd/25e34347-591a-44f9-9a4f-e5b56d8a010e/passport.jpg', 219, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:55:23.016Z", "original_name": "passport_alice.jpg", "quality_score": 78}'),
	('64663acb-77e9-441d-99a9-11be9c1f1689', '2025-08-27 23:55:23.019715+00', '2025-08-27 23:55:23.019715+00', '81a13840-8afd-42af-83f5-631e1ff720fd', '25e34347-591a-44f9-9a4f-e5b56d8a010e', 'photo', 'UK2025TEST0827LGUMU0_Alice_TestUser_personal.jpg', '/documents/81a13840-8afd-42af-83f5-631e1ff720fd/25e34347-591a-44f9-9a4f-e5b56d8a010e/personal.jpg', 219, 'image/jpeg', 'verified', NULL, NULL, NULL, NULL, '{"image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=", "upload_date": "2025-08-27T23:55:23.016Z", "original_name": "photo_alice.jpg", "quality_score": 82}');


--
-- Data for Name: notification_queue; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: rate_limit_tracking; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: tracking_tokens; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- Data for Name: buckets; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--

INSERT INTO "storage"."buckets" ("id", "name", "owner", "created_at", "updated_at", "public", "avif_autodetection", "file_size_limit", "allowed_mime_types", "owner_id", "type") VALUES
	('documents', 'documents', NULL, '2025-08-27 10:11:42.058662+00', '2025-08-27 10:11:42.058662+00', false, false, 5242880, '{image/jpeg,image/png,application/pdf}', NULL, 'STANDARD'),
	('photos', 'photos', NULL, '2025-08-27 10:11:42.058662+00', '2025-08-27 10:11:42.058662+00', false, false, 5242880, '{image/jpeg,image/png}', NULL, 'STANDARD'),
	('passports', 'passports', NULL, '2025-08-27 10:11:42.058662+00', '2025-08-27 10:11:42.058662+00', false, false, 5242880, '{image/jpeg,image/png,application/pdf}', NULL, 'STANDARD'),
	('temp-uploads', 'temp-uploads', NULL, '2025-08-27 21:19:29.787093+00', '2025-08-27 21:19:29.787093+00', false, false, 5242880, '{image/jpeg,image/png,image/jpg}', NULL, 'STANDARD'),
	('eta-documents', 'eta-documents', NULL, '2025-08-27 21:44:49.719484+00', '2025-08-27 21:44:49.719484+00', false, false, 10485760, '{application/pdf,application/json}', NULL, 'STANDARD');


--
-- Data for Name: buckets_analytics; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: iceberg_namespaces; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: iceberg_tables; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: objects; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: prefixes; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: s3_multipart_uploads; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: s3_multipart_uploads_parts; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: supabase_auth_admin
--

SELECT pg_catalog.setval('"auth"."refresh_tokens_id_seq"', 1, true);


--
-- PostgreSQL database dump complete
--

RESET ALL;
