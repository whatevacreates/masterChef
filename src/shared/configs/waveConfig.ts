export type WaveConfig = {
  repeat?: number;       
  paused?: boolean;      
  speed?: number;        
  snap?: number | false; 
  paddingRight?: number;  
  reversed?: boolean;    
};

export const waveConfig: WaveConfig = {
  repeat: -1,
  paused: false,
  speed: 1.2,
  snap: 1,
  paddingRight: 0,
  reversed: false,
};
