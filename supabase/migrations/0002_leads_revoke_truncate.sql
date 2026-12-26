-- The website's server role never empties the table. It keeps select, insert,
-- update and delete. Run after 0001_leads.sql.
revoke truncate on table public.leads from service_role;
