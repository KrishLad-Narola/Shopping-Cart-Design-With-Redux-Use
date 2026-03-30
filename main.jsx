

import { createRoot } from 'react-dom/client'

import { Provider } from 'react-redux'
import {store} from './src/Store'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './src/pages/Home'
import Cart from './src/pages/Cart'
import App from './src/App'


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/cart',
        element: <Cart />,
      },
    ],
  },
])

createRoot(document.querySelector('#root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
)
