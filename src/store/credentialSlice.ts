import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface CredentialState {
  agentStatus: 'idle' | 'connecting' | 'connected' | 'disconnected';
  agentType: 'edge' | 'cloud' | null;
  activeDid: string | null;
  credentials: any[];
}

const initialState: CredentialState = {
  agentStatus: 'idle',
  agentType: null,
  activeDid: null,
  credentials: [],
};

const credentialSlice = createSlice({
  name: 'credentials',
  initialState,
  reducers: {
    startConnection(state, action: PayloadAction<'edge' | 'cloud'>) {
      state.agentStatus = 'connecting';
      state.agentType = action.payload;
    },
    connectionSuccess(state, action: PayloadAction<{ did: string }>) {
      state.agentStatus = 'connected';
      state.activeDid = action.payload.did;
    },
    disconnectAgent(state) {
      state.agentStatus = 'idle';
      state.agentType = null;
      state.activeDid = null;
      state.credentials = [];
    },
    addMockCredential(state, action: PayloadAction<any>) {
      state.credentials.push(action.payload);
    }
  },
});

export const { startConnection, connectionSuccess, disconnectAgent, addMockCredential } = credentialSlice.actions;
export default credentialSlice.reducer;
