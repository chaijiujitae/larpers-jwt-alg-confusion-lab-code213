#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 --username postgres --dbname banque <<-EOSQL
    CREATE TABLE coffre (
        id SERIAL PRIMARY KEY,
        flag TEXT
    );

    INSERT INTO coffre (flag) VALUES ('CODE213{flag_de_test}');

    CREATE USER app_user WITH PASSWORD '${APP_DB_PASSWORD}';
    GRANT CONNECT ON DATABASE banque TO app_user;
    GRANT SELECT ON coffre TO app_user;
EOSQL