import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios.js';

const fetchUsers = async () => {
  const response = await axiosInstance.get('/users');
  return response.data?.users ?? [];
};

export function useGetUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });
}
