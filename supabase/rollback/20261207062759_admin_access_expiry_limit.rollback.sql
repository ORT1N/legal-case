-- Revert only the added duration ceiling; retain all grant requests and history.
alter table lc_admin.access_requests
  drop constraint if exists access_request_grant_max_365_days;
