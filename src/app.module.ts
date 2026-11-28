import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './modules/database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ResidentsModule } from './modules/residents/residents.module';
import { InfoChangeRequestsModule } from './modules/info-change-requests/info-change-requests.module';
import { CertificateRequestsModule } from './modules/certificate-requests/certificate-requests.module';
import { BarangayEventsModule } from './modules/barangay-events/barangay-events.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    ResidentsModule,
    InfoChangeRequestsModule,
    CertificateRequestsModule,
    BarangayEventsModule,
  ],
})
export class AppModule {}
