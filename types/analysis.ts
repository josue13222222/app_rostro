export interface Analysis {
  id: string;
  mood: {
    emotion: string;
    description: string;
    confidence: number;
  };
  age: {
    range: string;
  };
  gender: {
    type: string;
    confidence: number;
  };
  skin: {
    condition: string;
    description: string;
  };
  recommendations: string[];
  createdAt: string;
}
