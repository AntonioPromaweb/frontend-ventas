import { Routes } from '@angular/router';
import { ProductosComponent } from './pages/productos/productos';
import { ProductoFormComponent } from './pages/producto-form/producto-form';
import { CategoriasComponent } from './pages/categorias/categorias';
import { CategoriaFormComponent } from './pages/categoria-form/categoria-form';

export const routes: Routes = [
  { path: '', component: ProductosComponent },
  { path: 'productos/crear', component: ProductoFormComponent },
  { path: 'productos/editar/:id', component: ProductoFormComponent },
  { path: 'categorias', component: CategoriasComponent },
  { path: 'categorias/crear', component: CategoriaFormComponent },
  { path: 'categorias/editar/:id', component: CategoriaFormComponent }
];