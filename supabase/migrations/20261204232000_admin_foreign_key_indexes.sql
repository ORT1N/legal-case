-- Support existing foreign-key joins and lookups in the private admin schema.
create index if not exists access_events_request_id_idx
  on lc_admin.access_events (request_id);

create index if not exists access_requests_module_slug_idx
  on lc_admin.access_requests (module_slug);

create index if not exists grants_module_slug_idx
  on lc_admin.grants (module_slug);

-- Rollback:
-- drop index if exists lc_admin.access_events_request_id_idx;
-- drop index if exists lc_admin.access_requests_module_slug_idx;
-- drop index if exists lc_admin.grants_module_slug_idx;
