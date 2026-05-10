import React, { useState } from 'react';
import authService from '../../services/authService';
import BaseInput from '../../components/common/BaseInput';
import BaseButton from '../../components/common/BaseButton';

const ChangePasswordPage = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (formData.newPassword !== formData.confirmPassword) {
            alert("New passwords do not match!");
            return;
        }

        setLoading(true);
        try {
            await authService.changePassword(formData);
            alert("Password changed successfully!");
            setFormData({ oldPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            alert(error.response?.data?.message || "Failed to change password. Please check your current password.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <h2 className="text-xl font-bold mb-6 text-gray-800">Change Your Password</h2>
            <form onSubmit={handleChangePassword}>
                <BaseInput 
                    label="Current Password" 
                    type="password"
                    value={formData.oldPassword}
                    onChange={(e) => setFormData({...formData, oldPassword: e.target.value})}
                    required
                />
                <hr className="my-6 border-gray-100" />
                <BaseInput 
                    label="New Password" 
                    type="password"
                    value={formData.newPassword}
                    onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                    required
                />
                <BaseInput 
                    label="Confirm New Password" 
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    required
                />
                <BaseButton type="submit" className="w-full mt-4" loading={loading} variant="primary">
                    Save Changes
                </BaseButton>
            </form>
        </div>
    );
};

export default ChangePasswordPage;