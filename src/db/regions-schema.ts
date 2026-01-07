import {
  integer,
  pgTable,
  serial,
  timestamp,
  unique,
  varchar,
} from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

// Province table
export const provinces = pgTable('provinces', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// City table
export const cities = pgTable('cities', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  provinceId: integer('province_id')
    .references(() => provinces.id, {
      onDelete: 'cascade', // or 'restrict', 'set null' based on your needs
    })
    .notNull(),

  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Optional: Add a unique constraint for city name within a province
// (prevents duplicate city names in the same province)
export const cityNameProvinceUnique = unique('city_name_province_unique').on(
  cities.name,
  cities.provinceId,
)

// Define relations
export const provincesRelations = relations(provinces, ({ many }) => ({
  cities: many(cities),
}))

export const citiesRelations = relations(cities, ({ one }) => ({
  province: one(provinces, {
    fields: [cities.provinceId],
    references: [provinces.id],
  }),
}))
