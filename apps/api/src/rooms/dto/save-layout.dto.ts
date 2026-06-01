import { IsString, IsOptional, MaxLength, IsBoolean, IsNumber, Min } from 'class-validator';

export class CreateRoomDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsString()
  style?: string;

  @IsOptional()
  @IsNumber()
  @Min(100)
  width?: number;

  @IsOptional()
  @IsNumber()
  @Min(100)
  height?: number;
}

export class UpdateRoomDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;

  @IsOptional()
  @IsString()
  style?: string;
}

export class SaveLayoutDto {
  @IsOptional()
  @IsString()
  name?: string;

  layout: Record<string, any>;
}
