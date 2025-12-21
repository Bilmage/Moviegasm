'use client'

import {Provider} from 'react-redux'
import {PersistGate} from 'redux-persist/integration/react'
import store from '@/store'
import {persistStore} from 'redux-persist'

const persistor = persistStore(store)

export function ReduxProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  )
}
