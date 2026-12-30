import type { components } from './openapi';

// Kurznamen für die Datenmodelle der API (aus dem OpenAPI-Schema erzeugt).
export type Media = components['schemas']['Media'];
export type Author = components['schemas']['Author'];
export type Post = components['schemas']['BlogPost'];
export type CalendarEvent = components['schemas']['CalendarEvent'];
export type CopyrightEntry = components['schemas']['Copyright'];

// Beiträge und Termine, angereichert um den Bildnachweis des Covers.
export type PostWithCopyright = Post & { copyright?: CopyrightEntry | null };
export type EventWithCopyright = CalendarEvent & { copyright?: CopyrightEntry | null };
