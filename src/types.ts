/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Registration {
  id?: string;
  studentName: string;
  birthDate: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  address: string;
  program: 'TK-A' | 'TK-B' | 'Playgroup';
  status: 'pending' | 'verified' | 'paid' | 'rejected';
  registrationFeeStatus: 'unpaid' | 'paid';
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface BlogPost {
  id?: string;
  title: string;
  content: string;
  author: string;
  imageUrl?: string;
  category?: string;
  createdAt: string;
  published: boolean;
}

export interface Teacher {
  id?: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  order: number;
}

export interface GalleryImage {
  id?: string;
  url: string;
  caption?: string;
  album?: string;
  createdAt: string;
}

export interface ActivityLog {
  id?: string;
  userId: string;
  userEmail: string;
  action: string;
  target: string;
  timestamp: string;
}
