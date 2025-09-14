
import '@ant-design/v5-patch-for-react-19'
import AppLayout from './components/layout/AppLayout';
import { CryptoContextProvider } from './conext/crypto-context';

function App() {
  return (
    <CryptoContextProvider>
      <AppLayout />
    </CryptoContextProvider>
  )
}

export default App
