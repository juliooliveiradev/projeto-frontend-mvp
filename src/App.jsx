import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import { AuthProvider } from './hooks/useAuth';
import { InventoryProvider } from './hooks/useInventory';
import { RentalsProvider } from './hooks/useRentals';
import { FavoritesProvider } from './hooks/useFavorites';
import Account from './pages/Account/Account';
import BookDetail from './pages/BookDetail/BookDetail';
import Catalog from './pages/Catalog/Catalog';
import Favorites from './pages/Favorites/Favorites';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import NotFound from './pages/NotFound/NotFound';

export default function App() {
  return (
    <AuthProvider>
      <InventoryProvider>
        <RentalsProvider>
          <FavoritesProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="catalogo" element={<Catalog />} />
              <Route path="livro/:id" element={<BookDetail />} />
              <Route path="favoritos" element={<Favorites />} />
              <Route path="login" element={<Login />} />
              <Route
                path="conta"
                element={
                  <ProtectedRoute>
                    <Account />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </FavoritesProvider>
        </RentalsProvider>
      </InventoryProvider>
    </AuthProvider>
  );
}
