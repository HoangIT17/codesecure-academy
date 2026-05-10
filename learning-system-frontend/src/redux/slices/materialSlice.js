import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import materialService from '../../services/materialService';

// 1. Fetch danh sách tài liệu
export const fetchMaterials = createAsyncThunk('material/fetchAll', async (classId, { rejectWithValue }) => {
    try {
        const response = await materialService.getMaterialsByClass(classId);
        // 🌟 BẢO MẬT DỮ LIỆU: Tự động bóc tách lớp 'data' của Spring Boot
        const apiData = response.data; 
        const materialsArray = apiData.data || apiData; 
        
        return Array.isArray(materialsArray) ? materialsArray : [];
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Lỗi tải tài liệu");
    }
});

// 2. Thêm mới tài liệu
export const addMaterial = createAsyncThunk('material/add', async (payload, { rejectWithValue }) => {
    try {
        const formData = new FormData();
        formData.append('title', payload.title);
        formData.append('description', payload.description);
        
        if (payload.uploadMode === 'FILE' && payload.file) {
            formData.append('file', payload.file);
        } else if (payload.uploadMode === 'URL') {
            formData.append('externalLink', payload.fileUrl);
        }

        const response = await materialService.addMaterial(payload.classId, formData);
        
        // 🌟 FIX Ở ĐÂY: Trả về cục data bên trong BaseResponse
        return response.data?.data || response.data; 
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Lỗi thêm tài liệu");
    }
});

// 3. Sửa tài liệu
export const updateMaterial = createAsyncThunk('material/update', async ({ id, payload }, { rejectWithValue }) => {
    try {
        const formData = new FormData();
        formData.append('title', payload.title);
        formData.append('description', payload.description);
        
        if (payload.uploadMode === 'FILE' && payload.file) {
            formData.append('file', payload.file);
        } else if (payload.uploadMode === 'URL') {
            formData.append('externalLink', payload.fileUrl);
        }

        const response = await materialService.updateMaterial(id, formData);
        
        // 🌟 FIX Ở ĐÂY: Trả về dữ liệu chuẩn để Update Local State
        return response.data?.data || response.data || { ...payload, id }; 
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Lỗi cập nhật tài liệu");
    }
});

// 4. Xóa tài liệu
export const deleteMaterial = createAsyncThunk('material/delete', async (id, { rejectWithValue }) => {
    try {
        await materialService.deleteMaterial(id);
        return id; // Trả về ID để xóa khỏi mảng State
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "Lỗi xóa tài liệu");
    }
});

const materialSlice = createSlice({
    name: 'material',
    initialState: {
        materials: [],
        loading: false,
        error: null,
    },
    reducers: {
        clearMaterialError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // --- Fetch ---
            .addCase(fetchMaterials.pending, (state) => { 
                state.loading = true; 
                state.error = null;
            })
            .addCase(fetchMaterials.fulfilled, (state, action) => {
                state.loading = false;
                state.materials = action.payload;
            })
            .addCase(fetchMaterials.rejected, (state, action) => { 
                state.loading = false; 
                state.error = action.payload; 
            })
            
            // --- Add ---
            .addCase(addMaterial.fulfilled, (state, action) => {
                if (action.payload) {
                    state.materials.push(action.payload); // Đẩy dữ liệu chuẩn vào mảng
                }
            })
            
            // --- Update ---
            .addCase(updateMaterial.fulfilled, (state, action) => {
                if (action.payload && action.payload.id) {
                    const index = state.materials.findIndex(m => m.id === action.payload.id);
                    if (index !== -1) {
                        state.materials[index] = action.payload;
                    }
                }
            })
            
            // --- Delete ---
            .addCase(deleteMaterial.fulfilled, (state, action) => {
                state.materials = state.materials.filter(m => m.id !== action.payload);
            });
    }
});

export const { clearMaterialError } = materialSlice.actions;
export default materialSlice.reducer;