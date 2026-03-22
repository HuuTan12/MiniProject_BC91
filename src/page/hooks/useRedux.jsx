import React from 'react'
import {useSelector,useDispatch} from 'react-redux'

const useRedux = () => {
    const rootState= useSelector(state => state.rootState);
    const dispatch = useDispatch();
  return {
    rootState,
    dispatch
  }
}

export default useRedux