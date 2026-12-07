-- Limit newly requested administrative grants to one year.
-- Existing grants and access-request/audit records are left unchanged.
alter table lc_admin.access_requests
  add constraint access_request_grant_max_365_days
  check (
    action <> 'grant'
    or expires_at <= requested_at + interval '365 days'
  );
