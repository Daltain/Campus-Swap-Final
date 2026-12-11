# CampusSwap ER Diagram

```mermaid
erDiagram
  USER ||--o{ PRODUCT : sells
  USER ||--o{ FAVORITE : has
  CATEGORY ||--o{ PRODUCT : categorizes
  PRODUCT ||--o{ FAVORITE : favorited
  CONTACTMESSAGE
```
