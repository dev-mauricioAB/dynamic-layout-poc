# dynamic-layout-poc

A proof of concept for studying dynamic layout behavior driven by user interactions, especially drag-and-drop, resize intent, and container repositioning in React using `dnd-kit`.

## Objective

The main goal of this project is to explore how a layout can respond dynamically to user handlers, allowing items or containers to change position while the interface keeps visual order and interaction feedback clear.

This project is not meant to be a final product. It is a technical study focused on experimenting with draggable cards, sortable grids, possible container movement, and future layout sizing strategies based on direct manipulation by the user.

## What is being studied

The proof of concept investigates how to build interactive layouts where users can press, drag, and drop elements while nearby elements automatically reposition to reflect the candidate drop area.

It also studies how `dnd-kit` can be used as the base interaction engine because the library provides drag-and-drop primitives, sortable presets, collision detection, and support for multiple input methods such as pointer, mouse, touch, and keyboard.

## Why dnd-kit

`dnd-kit` is a good fit for this study because it is modular, extensible, and oriented around building custom drag-and-drop interfaces rather than forcing a rigid UI model.

Its sortable tools support common layouts such as lists and grids, while its core concepts also allow more advanced cases like multiple sortable containers and cross-container movement.

## Current exploration areas

- Sortable card grids with live repositioning while dragging.
- Floating drag overlays to improve visual feedback during movement.
- Dynamic container behavior for future experiments with layout sections and nested drop zones.
- Input handling with pointer-based interactions and possible keyboard accessibility support.
- State-driven layout updates in React, where the rendered order comes from application state instead of manual DOM mutation.

## Learning goals

- Understand how drag state maps to layout state in React.
- Compare library-driven sortable behavior with custom pointer-event implementations.
- Evaluate user experience details such as placeholder behavior, overlay feedback, collision handling, and drop accuracy.
- Prepare a base for future experiments with dynamic layout sizing and adaptive container organization.
