import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) throw new Error('Failed to fetch users');
    return res.json();
});

const initialState = {
    items: [],
    status: 'idle',
    error: null,
    sortAscending: true,
};

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        addUser: (state, action) => {
            const newUser = { ...action.payload, id: Date.now() + 1000000 };
            state.items.unshift(newUser);
        },

        sortByName: (state) => {
            state.items = [...state.items].sort((a, b) =>
                state.sortAscending ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
            );
            state.sortAscending = !state.sortAscending;
        },
        deleteUser: (state, action) => {
            state.items = state.items.filter((u) => u.id !== action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = 'idle';
                    const localUsers = state.items.filter(u => u.id > 1000000);
                state.items = [...localUsers, ...action.payload];
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            });
    },
});


export const { addUser, sortByName, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
