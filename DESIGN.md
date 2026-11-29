# MVP requirements
Users wull be able to create a travel bucket list where they can browse, manage, search, and filter destinations. They can also see travel stats, and keep changes after refresh. Include responsive layout and keyboard accessibility.

# Data model
- `id` (string) uniquely identifies a destination.
- `name` (string) is the city name.
- `country` (string) is the country name.
- `visited` (boolean) is `true` if the destination has been visited and `false` otherwise.

A destination’s `id` stays the same when its name or country changes so the app can still identify the same entry.

# How the gallery works
`App` uses `destinations.map()` to render one `DestinationCard` for each object in the array. It passes the object to the card through the `destination` prop and uses the object’s `id` as the React key. Each card reads its prop to display the city, country, and visited status.

# Gallery wireframes
Mobile (390px) — Page title, then Buenos Aires, Medellín, and Santiago stacked in one column.
## Mobile (390px)

```text
Travel Bucket List

+----------------+
| Buenos Aires   |
| Argentina      |
| Not visited    |
+----------------+

+----------------+
| Medellín       |
| Colombia       |
| Visited        |
+----------------+

+----------------+
| Santiago       |
| Chile          |
| Not visited    |
+----------------+
```


Wider layout (768px) — Page title, then Buenos Aires and Medellín side by side, with Santiago on the next row.
Travel Bucket List

+----------------+  +----------------+
| Buenos Aires   |  | Medellín       |
| Argentina      |  | Colombia       |
| Not visited    |  | Visited        |
+----------------+  +----------------+
+----------------+
| Santiago       |
| Chile          |
| Not visited    |
+----------------+