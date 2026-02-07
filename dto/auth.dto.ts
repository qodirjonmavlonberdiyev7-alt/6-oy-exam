
export interface CreateAuthDto {
  username: string;  
  email: string;        
  password: string;
  role?: "superadmin" | "admin" | "user";
  isVerified?: boolean;   
  otp?: string;          
  otpTime?: Date;        
}

export interface UpdateAuthDto {
  username?: string;     
  email?: string;         
  password?: string;      
  role?: "superadmin" | "admin" | "user";
  isVerified?: boolean;   
  otp?: string;           
  otpTime?: Date;         
}
