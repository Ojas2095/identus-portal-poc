import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { type RootState, type AppDispatch } from './store';
import { startConnection, connectionSuccess, disconnectAgent, addMockCredential } from './store/credentialSlice';

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { agentStatus, agentType, activeDid, credentials } = useSelector((state: RootState) => state.credentials);

  useEffect(() => {
    if (agentStatus === 'connecting') {
      const timer = setTimeout(() => {
        const mockDid = `did:prism:mock${Math.random().toString(36).substring(2, 10)}`;
        dispatch(connectionSuccess({ did: mockDid }));
        dispatch(addMockCredential({
          id: `urn:uuid:${Math.random().toString(36).substring(2, 10)}`,
          type: ['VerifiableCredential', 'UniversityDegreeCredential'],
          issuer: 'did:prism:university_of_example',
          issuanceDate: new Date().toISOString(),
          credentialSubject: {
            degree: {
              type: 'Degree',
              name: 'Bachelor of Science in Computer Science'
            }
          }
        }));
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [agentStatus, dispatch]);

  const handleConnect = (type: 'edge' | 'cloud') => {
    dispatch(startConnection(type));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-sm relative z-10">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl shadow-md">
            I
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Identus Portal (Mock)</span>
        </div>
        <div className="flex items-center space-x-6">
          <span className="text-sm font-medium text-slate-500">
            Status: <span className={agentStatus === 'connected' ? 'text-green-500 font-bold' : 'text-slate-400'}>{agentStatus.toUpperCase()}</span>
          </span>
          {agentStatus === 'connected' && (
            <button 
              onClick={() => dispatch(disconnectAgent())}
              className="text-sm font-medium bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200"
            >
              Disconnect
            </button>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-8 mt-4 relative">
        {agentStatus === 'idle' || agentStatus === 'disconnected' ? (
          <div className="flex flex-col items-center justify-center h-[60vh] space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 tracking-tight">Select Agent Identity</h1>
              <p className="text-lg text-slate-500 max-w-lg mx-auto">
                Connect your offline Browser Edge Agent or sync with a custodial Cloud Agent framework.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
              {/* Edge Agent Card */}
              <button 
                onClick={() => handleConnect('edge')}
                className="group relative bg-white border border-slate-200 rounded-3xl p-8 text-left hover:shadow-2xl hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Edge Agent</h3>
                <p className="text-slate-500">Initialize a local DID strictly controlled within your browser's IndexedDB storage scope.</p>
              </button>

              {/* Cloud Agent Card */}
              <button 
                onClick={() => handleConnect('cloud')}
                className="group relative bg-white border border-slate-200 rounded-3xl p-8 text-left hover:shadow-2xl hover:border-indigo-500 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Cloud Agent</h3>
                <p className="text-slate-500">Connect directly to an enterprise Hyperledger Identus managed cloud instance via API.</p>
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-in slide-in-from-bottom-8 duration-500 max-w-4xl mx-auto space-y-6">
            <button 
              onClick={() => dispatch(disconnectAgent())}
              className="text-sm font-semibold text-slate-500 hover:text-slate-800 mb-4 flex items-center space-x-2"
            >
              <span>← Terminate Connection</span>
            </button>
            
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="bg-slate-900 p-8 text-white">
                <h2 className="text-3xl font-bold mb-2">
                  {agentType === 'edge' ? 'Browser Edge Agent' : 'Custodial Cloud Agent'}
                </h2>
                <div className="flex items-center space-x-2 text-slate-400 font-mono text-sm">
                  {agentStatus === 'connecting' ? (
                       <span className="animate-pulse">Establishing connection via @hyperledger/identus-sdk...</span>
                  ) : (
                       <span>Active DID: <span className="text-green-400">{activeDid}</span></span>
                  )}
                </div>
              </div>
              
              <div className="p-8 bg-slate-50 space-y-6">
                <h3 className="text-lg font-bold text-slate-700">Verifiable Credentials Wallet</h3>
                
                {agentStatus === 'connecting' ? (
                  <div className="animate-pulse flex space-x-4">
                    <div className="flex-1 space-y-4 py-1">
                      <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                      <div className="space-y-2">
                        <div className="h-4 bg-slate-200 rounded"></div>
                        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {credentials.map((cred, i) => (
                      <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                         <div className="flex justify-between items-start mb-4">
                            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
                              {cred.type?.[1] || 'Credential'}
                            </span>
                            <span className="text-slate-400 text-xs break-all ml-4">ID: {cred.id}</span>
                         </div>
                         <h4 className="text-xl font-bold text-slate-900 mb-1">
                           {cred.credentialSubject?.degree?.name || 'Verified Identity'}
                         </h4>
                         <p className="text-sm text-slate-500 mb-4">Issuer: <span className="font-mono">{cred.issuer}</span></p>
                         <pre className="bg-slate-900 text-slate-300 p-4 rounded-xl text-xs overflow-x-auto">
                           {JSON.stringify(cred, null, 2)}
                         </pre>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
