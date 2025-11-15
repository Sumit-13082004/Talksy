import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios.js';

const fetchFriends = async () => {
  const response = await axiosInstance.get('/users/friends');
  return response.data?.friends ?? [];
};

export function useGetFriends() {
  return useQuery({
    queryKey: ['friends'],
    queryFn: fetchFriends,
  });
}
