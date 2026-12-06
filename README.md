![Commandes](screenshots/01-commandes.png)

![Schema Protobuf](screenshots/02-schema-protobuf.png)

![Code des trois formats](screenshots/03-code-json-xml-protobuf.png)

![Execution](screenshots/04-execution.png)

![Contenu JSON](screenshots/05-contenu-json.png)

![Contenu XML](screenshots/06-contenu-xml.png)

![Contenu Protobuf](screenshots/07-contenu-protobuf.png)

![Tailles comparees](screenshots/08-tailles-comparees.png)

![Temps mesures](screenshots/09-temps-mesures.png)

![Tests](screenshots/10-tests.png)

![Mode JSON](screenshots/11-mode-json.png)

## Jeu de donnees

Le laboratoire serialise un referentiel de 5 collaborateurs (`id`, `nom`,
`salaire`). Le schema Protobuf correspondant est decrit dans
[`employee.proto`](employee.proto) (package `lab17.talents`). Les trois
formats produisent respectivement `data.json`, `data.xml` (racine
`<collaborateurs>`) et `data.proto`.