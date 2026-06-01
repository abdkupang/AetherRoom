import { PrismaClient, UserRole, UserPlan, RoomStatus, CollabRole, AIGenerationType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash password
  const passwordHash = await bcrypt.hash('password123', 12);

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@aetherroom.com' },
    update: {},
    create: {
      email: 'admin@aetherroom.com',
      name: 'Aether Admin',
      passwordHash,
      role: UserRole.ADMIN,
      plan: UserPlan.ENTERPRISE,
      isVerified: true,
    },
  });

  // Create demo users
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'sarah@example.com' },
      update: {},
      create: {
        email: 'sarah@example.com',
        name: 'Sarah Johnson',
        passwordHash,
        plan: UserPlan.PRO,
        isVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'demo@aetherroom.com' },
      update: {},
      create: {
        email: 'demo@aetherroom.com',
        name: 'Demo User',
        passwordHash,
        plan: UserPlan.FREE,
        isVerified: true,
      },
    }),
  ]);

  // Create furniture items
  const furnitureData = [
    { name: 'Nordic 3-Seater Sofa', category: 'Sofa', style: ['Scandinavian', 'Minimalist'], color: '#6b7280', dimensions: { width: 220, height: 85, depth: 90 } },
    { name: 'L-Shape Corner Sofa', category: 'Sofa', style: ['Contemporary', 'Modern'], color: '#374151', dimensions: { width: 280, height: 85, depth: 200 } },
    { name: 'Marble Coffee Table', category: 'Table', style: ['Modern Luxury', 'Contemporary'], color: '#94a3b8', dimensions: { width: 100, height: 45, depth: 50 } },
    { name: 'Zen Dining Table', category: 'Table', style: ['Japandi', 'Minimalist'], color: '#92400e', dimensions: { width: 160, height: 75, depth: 80 } },
    { name: 'Wabi-Sabi Armchair', category: 'Chair', style: ['Japandi', 'Scandinavian'], color: '#b45309', dimensions: { width: 70, height: 85, depth: 70 } },
    { name: 'Velvet Accent Chair', category: 'Chair', style: ['Modern Luxury', 'Contemporary'], color: '#7c3aed', dimensions: { width: 65, height: 90, depth: 65 } },
    { name: 'Platform King Bed', category: 'Bed', style: ['Minimalist', 'Japandi'], color: '#1e40af', dimensions: { width: 180, height: 35, depth: 200 } },
    { name: 'Twin Loft Bed', category: 'Bed', style: ['Industrial', 'Modern'], color: '#374151', dimensions: { width: 100, height: 170, depth: 200 } },
    { name: 'Arc Floor Lamp', category: 'Lamp', style: ['Contemporary', 'Modern Luxury'], color: '#fbbf24', dimensions: { width: 30, height: 180, depth: 30 } },
    { name: 'Pendant Cluster Light', category: 'Lamp', style: ['Industrial', 'Modern Luxury'], color: '#f59e0b', dimensions: { width: 60, height: 80, depth: 60 } },
    { name: 'Studio Writing Desk', category: 'Office', style: ['Minimalist', 'Scandinavian'], color: '#374151', dimensions: { width: 120, height: 75, depth: 60 } },
    { name: 'Corner Standing Desk', category: 'Office', style: ['Industrial', 'Contemporary'], color: '#1f2937', dimensions: { width: 160, height: 75, depth: 100 } },
    { name: 'Monstera Plant Pot', category: 'Decoration', style: ['Contemporary', 'Japandi'], color: '#16a34a', dimensions: { width: 30, height: 60, depth: 30 } },
    { name: 'Abstract Wall Art', category: 'Decoration', style: ['Modern Luxury', 'Contemporary'], color: '#7c3aed', dimensions: { width: 80, height: 5, depth: 60 } },
    { name: 'Loft Bookshelf', category: 'Storage', style: ['Industrial', 'Minimalist'], color: '#78350f', dimensions: { width: 80, height: 180, depth: 25 } },
    { name: 'TV Entertainment Unit', category: 'Entertainment', style: ['Minimalist', 'Scandinavian'], color: '#1f2937', dimensions: { width: 160, height: 50, depth: 45 } },
  ];

  const furniture = await Promise.all(
    furnitureData.map((f) =>
      prisma.furnitureItem.upsert({
        where: { id: f.name.toLowerCase().replace(/\s+/g, '-') },
        update: {},
        create: {
          id: f.name.toLowerCase().replace(/\s+/g, '-'),
          ...f,
        },
      })
    )
  );

  // Create rooms for users
  const room1 = await prisma.room.create({
    data: {
      name: 'Nordic Living Room',
      description: 'A clean Scandinavian-inspired living space',
      style: 'Scandinavian',
      status: RoomStatus.PUBLISHED,
      isPublic: true,
      ownerId: users[0].id,
      layouts: {
        create: {
          name: 'Main Layout',
          layoutData: {
            roomConfig: {
              width: 500,
              height: 400,
              wallColor: '#f5f0e8',
              floorColor: '#d4c4a0',
              floorTexture: 'wood',
              wallTexture: 'plain',
              ambientLight: 0.8,
              lightColor: '#ffffff',
            },
            items: [
              { id: 'item-1', catalogId: 'nordic-3-seater-sofa', name: 'Nordic Sofa', x: 80, y: 80, width: 220, height: 85, rotation: 0, color: '#6b7280', category: 'Sofa', zIndex: 0, locked: false, visible: true },
              { id: 'item-2', catalogId: 'marble-coffee-table', name: 'Coffee Table', x: 110, y: 200, width: 100, height: 50, rotation: 0, color: '#94a3b8', category: 'Table', zIndex: 1, locked: false, visible: true },
            ],
          },
          isActive: true,
        },
      },
    },
  });

  const room2 = await prisma.room.create({
    data: {
      name: 'Japandi Bedroom',
      description: 'Serene and minimalist bedroom design',
      style: 'Japandi',
      status: RoomStatus.DRAFT,
      ownerId: users[1].id,
      layouts: {
        create: {
          name: 'Initial Layout',
          layoutData: {
            roomConfig: {
              width: 400,
              height: 350,
              wallColor: '#e8e0d5',
              floorColor: '#c9b99a',
              floorTexture: 'tatami',
              wallTexture: 'washi',
              ambientLight: 0.7,
              lightColor: '#fff5e6',
            },
            items: [
              { id: 'item-3', catalogId: 'platform-king-bed', name: 'Platform Bed', x: 100, y: 60, width: 180, height: 200, rotation: 0, color: '#1e40af', category: 'Bed', zIndex: 0, locked: false, visible: true },
            ],
          },
          isActive: true,
        },
      },
    },
  });

  // Create collaboration
  await prisma.collaboration.create({
    data: {
      roomId: room1.id,
      userId: users[1].id,
      role: CollabRole.EDITOR,
      isAccepted: true,
      joinedAt: new Date(),
    },
  });

  // Create activities
  await prisma.activity.createMany({
    data: [
      { userId: users[0].id, roomId: room1.id, action: 'room.created', detail: { roomName: 'Nordic Living Room' } },
      { userId: users[0].id, roomId: room1.id, action: 'furniture.added', detail: { furnitureName: 'Nordic Sofa' } },
      { userId: users[0].id, roomId: room1.id, action: 'ai.generated', detail: { type: 'LAYOUT', style: 'Scandinavian' } },
      { userId: users[1].id, roomId: room1.id, action: 'collaboration.joined', detail: {} },
    ],
  });

  // Create AI generations
  await prisma.aIGeneration.createMany({
    data: [
      {
        userId: users[0].id,
        roomId: room1.id,
        type: AIGenerationType.LAYOUT,
        prompt: 'Generate a Scandinavian layout for 5x4m living room with north-facing window',
        result: { layout: [{ x: 80, y: 80, furniture: 'Nordic Sofa' }], palette: ['#f5f0e8', '#d4c4a0', '#6b7280'] },
        tokens: 450,
      },
      {
        userId: users[0].id,
        type: AIGenerationType.PALETTE,
        prompt: 'Warm autumn-inspired bedroom palette',
        result: { colors: ['#C4845A', '#8B6F47', '#D4A96A', '#F2E6D9'], name: 'Autumn Warmth' },
        tokens: 200,
      },
    ],
  });

  // Create favorite furniture
  await prisma.favoriteFurniture.createMany({
    data: [
      { userId: users[0].id, furnitureId: furniture[0].id },
      { userId: users[0].id, furnitureId: furniture[2].id },
      { userId: users[1].id, furnitureId: furniture[6].id },
    ],
  });

  console.log('✅ Seed complete!');
  console.log(`   Admin: admin@aetherroom.com / password123`);
  console.log(`   User 1: sarah@example.com / password123`);
  console.log(`   Demo: demo@aetherroom.com / password123`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
