import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable, of, tap } from 'rxjs';
import { User } from '../interfaces/user.model';
import { DataUtils } from '../utils/data-utils';

const STORAGE_KEY = 'localUsers';

@Injectable({ providedIn: 'root' })
export class DataService {
  dataUtils = DataUtils;
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$ = this.usersSubject.asObservable();

  constructor() {
    this.initializeStorage();
  }

  private initializeStorage(): void {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      this.fetchAndStoreInitialUsers().subscribe(() => {
        this.updateSubjectFromStorage();
      });
    } else {
      this.updateSubjectFromStorage();
    }
  }

  private updateSubjectFromStorage(): void {
    const users = this.loadUsersFromStorage();
    this.usersSubject.next(users);
  }

  private fetchAndStoreInitialUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      map((users) =>
        users.map((user) => ({
          ...user,
          phone: user.phone
            ? this.dataUtils.cleanAndValidatePhone(user.phone)
            : user.phone,
        }))
      ),
      tap((users) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
      })
    );
  }

  private loadUsersFromStorage(): User[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveUsersToStorage(users: User[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }

  getUsers(): Observable<User[]> {
    return this.users$;
  }

  getUserById(id: number): Observable<User | undefined> {
    const users = this.loadUsersFromStorage();
    const user = users.find((u) => u.id === id);
    return of(user);
  }

  addUser(user: Omit<User, 'id'>): Observable<User> {
    const users = this.loadUsersFromStorage();

    // Asigna un nuevo ID único (simulación de backend)
    const newId =
      users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 11;

    const newUser: User = { ...user, id: newId, isFeatured: false };
    users.push(newUser);
    this.saveUsersToStorage(users);
    this.updateSubjectFromStorage();

    return of(newUser);
  }

  updateUser(updatedUser: User): Observable<User | null> {
    let users = this.loadUsersFromStorage();
    const index = users.findIndex((u) => u.id === updatedUser.id);

    if (index > -1) {
      users[index] = updatedUser;
      this.saveUsersToStorage(users);
      this.updateSubjectFromStorage();
      return of(updatedUser);
    }

    return of(null); // No encontrado
  }

  deleteUser(id: number): Observable<boolean> {
    let users = this.loadUsersFromStorage();
    const initialLength = users.length;

    users = users.filter((u) => u.id !== id);

    if (users.length < initialLength) {
      this.saveUsersToStorage(users);
      this.updateSubjectFromStorage();
      return of(true); // Eliminado con éxito
    }

    return of(false); // No se encontró el usuario
  }

  getFeaturedUsers(): Observable<User[]> {
    const users = this.loadUsersFromStorage();
    // Filtra los usuarios que tienen isFeatured como true
    const featuredUsers = users.filter((u) => u.isFeatured === true);
    return of(featuredUsers);
  }

  toggleFeatured(id: number): Observable<boolean | null> {
    let users = this.loadUsersFromStorage();
    const index = users.findIndex((u) => u.id === id);

    if (index > -1) {
      const user = users[index];
      const newState = !user.isFeatured;

      users[index] = {
        ...user,
        isFeatured: newState,
      };

      this.saveUsersToStorage(users);
      this.updateSubjectFromStorage();
      return of(newState);
    }

    return of(null); // Usuario no encontrado
  }
}
