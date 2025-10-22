import { useQuery } from '@tanstack/react-query';
// import { getCityList, getLoginUserInfo } from 'api/axios/common/common';

// 임시 함수 - 실제 API 호출 함수로 교체 필요
const getLoginUserInfo = async () => {
  // TODO: 실제 API 호출 로직 구현
  return null;
};

const useGetLoginUserInfoQuery = ({
  accessToken,
}: {
  accessToken: string | null;
}) => {
  return useQuery({
    queryKey: ['login-user-info'],
    queryFn: () => getLoginUserInfo(),
    gcTime: 1000 * 5,
    refetchOnWindowFocus: false,
    enabled: !!accessToken,
  });
};

export default useGetLoginUserInfoQuery;
