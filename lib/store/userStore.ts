import { create } from 'zustand';
import { User, Address } from '../types';

interface UserStore {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  addAddress: (address: Address) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: {
    id: 'guest',
    name: 'Guest User',
    phone: 'Guest User',
    email: 'guest@gmail.com',
    createdAt: new Date(),
    addresses: [],
    defaultAddressId: null,
  },
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  addAddress: (address) =>
    set((state) => ({
      user: state.user
        ? { ...state.user, addresses: [...state.user.addresses, address] }
        : null,
    })),

  removeAddress: (addressId) =>
    set((state) => ({
      user: state.user
        ? {
            ...state.user,
            addresses: state.user.addresses.filter((a) => a.id !== addressId),
          }
        : null,
    })),

  setDefaultAddress: (addressId) =>
    set((state) => ({
      user: state.user
        ? {
            ...state.user,
            defaultAddressId: addressId,
            addresses: state.user.addresses.map((a) => ({
              ...a,
              isDefault: a.id === addressId,
            })),
          }
        : null,
    })),

  logout: () => set({ user: null, isAuthenticated: false }),
}));
