import { createRoot } from 'react-dom/client'
import './index.css'

import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from './App';



const CreateFlashcard = React.lazy(() => import('./pages/create-flashcard/create-flashcard'));
const Flashcards = React.lazy(() => import('./pages/flashcards/flashcards'));
const ViewFlashcards = React.lazy(() => import('./pages/flashcards/view-flashcards'));


const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: CreateFlashcard },
      { path: "flashcards", Component: Flashcards },
      { path: "flashcard", Component: ViewFlashcards },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
   <RouterProvider router={router} />,
)
