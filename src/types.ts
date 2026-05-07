/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
}

export interface Service {
  title: string;
  description: string;
  iconName: string;
}

export interface PricingRate {
  method: string;
  city: string;
  price: string;
  delay: string;
}
