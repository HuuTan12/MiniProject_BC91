import React from 'react'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'

const useRouting = () => {
    const params = useParams();
    const location = useLocation();
    const navigate= useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
  return (
    {
        params,
        location,
        navigate,
        searchParams,
        setSearchParams
    }
  )
}

export default useRouting