-- On crée une table "coffre"
CREATE TABLE coffre (
  id SERIAL PRIMARY KEY,
  flag TEXT --colonne qui contient le flag
);

-- On met le flag secret dedans
INSERT INTO coffre (flag) VALUES ('CODE213{flag_de_test}');