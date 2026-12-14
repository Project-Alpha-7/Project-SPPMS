---
name: 'PrintFlow OS — Google Material Design 3'
description: 'Clean, premium Google Material Design 3 (Material You) design system for PrintFlow OS (SPPMS) featuring tonal surface elevation, pill-shaped navigation indicators, and Google Fonts typography.'
title: 'PrintFlow OS — Google Material Design 3'
version: 3.0.0
generated: true
colors:
  primary: '#0B57D0'
  on-primary: '#ffffff'
  primary-hover: '#0842A0'
  secondary: '#00639B'
  accent: '#00639B'
  neutral: '#F0F4F9'
  surface: '#FFFFFF'
  on-surface: '#1F1F1F'
  on-surface-variant: '#444746'
  surface-dim: '#E9EEF6'
  surface-container: '#F0F4F9'
  background: '#F8FAFD'
  text-primary: '#1F1F1F'
  text-secondary: '#444746'
  text-muted: '#747775'
  border: '#E0E3E7'
  outline: '#747775'
  border-subtle: '#EEF2F6'
  error: '#B3261E'
  success: '#146C2E'
typography:
  display-lg:
    fontFamily: 'Outfit'
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1.18
  display-lg-mobile:
    fontFamily: 'Outfit'
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.22
  headline-lg:
    fontFamily: 'Outfit'
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.25
  headline-md:
    fontFamily: 'Outfit'
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.3
  headline-sm:
    fontFamily: 'Outfit'
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.35
  title-lg:
    fontFamily: 'Outfit'
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
  body-md:
    fontFamily: 'Roboto'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: 'Roboto'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: 'Roboto Mono'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  2xl: 28px
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
motion:
  fast:
    duration: 180ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  standard:
    duration: 300ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
---

# PrintFlow OS — Google Material Design 3 System

## Overview
Premium Google Material Design 3 (Material You) design system for PrintFlow OS (SPPMS). Built around clean tonal surface hierarchy (`#F8FAFD` canvas, `#F0F4F9` tonal containers, `#FFFFFF` elevated cards), Google Blue (`#0B57D0`) primary actions, tonal pill indicators (`#D3E3FD` / `#C2E7FF`), and a full-width horizontal top navigation bar on desktop. Supports Light (`#F8FAFD`) and Dark (`#131314`) Material 3 themes.

## Colors
- **Primary**: #0B57D0 (Google Blue — primary CTAs, focus rings, key actions)
- **On-Primary**: #ffffff
- **Secondary**: #00639B (Material Teal/Blue — secondary highlights)
- **Neutral Surface**: #F0F4F9 (Material 3 Surface Container)
- **Page Background**: #F8FAFD (Material 3 Light Canvas)

## Typography
- **Display & Headline Font**: Outfit (clean geometric Google Sans-inspired display face)
- **Body Font**: Roboto (Google's canonical UI & body font with `tabular-nums`)
- **Technical / Mono Font**: Roboto Mono (job IDs, DPI telemetry, timestamps)

## Layout & Navigation
- **Desktop Navigation**: Full-width horizontal Top App Bar (`h-16`) with centered Material 3 pill links and active tonal pill indicator (`#D3E3FD`). No left sidebar.
- **Mobile Navigation**: Clean Material 3 Top App Bar + Material 3 Bottom Navigation Bar with pill-shaped active icon indicator.

## Elevation & Depth
- **Tonal Surface Hierarchy**: Differentiate sections using clean tonal steps (`#F8FAFD` -> `#F0F4F9` -> `#FFFFFF`) with crisp `1px` hairline borders (`#E0E3E7`) and subtle Material elevation shadows.
- **Shape**: `rounded-xl` (24px) for cards, `rounded-md` (16px) for inner containers, `rounded-full` (9999px) for buttons, chips, and navigation pills.

## Do's and Don'ts
- **Do**: Use clean sentence-case headings, generous padding, tonal Material 3 cards, and horizontal top navigation on desktop.
- **Don't**: Use cluttered 7-column micro-KPI strips, excessive all-caps monospace badges, or sidebars on desktop.
