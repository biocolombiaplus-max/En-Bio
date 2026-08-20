import "server-only";
import { readJson, writeJson } from "./jsonStore";
import { CRM_CUSTOMERS } from "./data";
import type { CrmCustomer, LeadSource } from "./types";

const FILE = "crm-customers.json";

function loadCustomers(): CrmCustomer[] {
  return readJson<CrmCustomer[]>(FILE, CRM_CUSTOMERS);
}

function saveCustomers(customers: CrmCustomer[]) {
  writeJson(FILE, customers);
}

export function listCustomers(): CrmCustomer[] {
  return loadCustomers().sort((a, b) => (a.lastOrderAt ?? a.firstContactAt) < (b.lastOrderAt ?? b.firstContactAt) ? 1 : -1);
}

export function getOrCreateCustomer(name: string, phone: string, source: LeadSource): CrmCustomer {
  const customers = loadCustomers();
  const normalizedPhone = phone.replace(/\D/g, "");
  let customer = customers.find((c) => c.phone.replace(/\D/g, "") === normalizedPhone);
  if (!customer) {
    customer = {
      id: `c_${Date.now()}_${Math.round(Math.random() * 1000)}`,
      name,
      phone,
      source,
      firstContactAt: new Date().toISOString(),
      converted: false,
      ordersCount: 0,
      loyaltyProgress: 0,
      freeRewardsEarned: 0,
      freeRewardsRedeemed: 0,
    };
    customers.push(customer);
    saveCustomers(customers);
  }
  return customer;
}

export function registerOrderForCustomer(
  customerId: string,
  wasFreeReward: boolean
): { loyaltyProgress: number; freeRewardsEarned: number } {
  const customers = loadCustomers();
  const customer = customers.find((c) => c.id === customerId);
  if (!customer) return { loyaltyProgress: 0, freeRewardsEarned: 0 };

  customer.converted = true;
  customer.ordersCount += 1;
  customer.lastOrderAt = new Date().toISOString();

  if (wasFreeReward) {
    customer.freeRewardsRedeemed += 1;
  } else {
    customer.loyaltyProgress += 1;
    if (customer.loyaltyProgress >= 10) {
      customer.freeRewardsEarned += 1;
      customer.loyaltyProgress = 0;
    }
  }

  saveCustomers(customers);
  return { loyaltyProgress: customer.loyaltyProgress, freeRewardsEarned: customer.freeRewardsEarned };
}

export function markContacted(customerId: string): CrmCustomer | undefined {
  const customers = loadCustomers();
  const customer = customers.find((c) => c.id === customerId);
  if (!customer) return undefined;
  customer.lastContactedAt = new Date().toISOString();
  saveCustomers(customers);
  return customer;
}

export function pendingRemarketingLeads(): CrmCustomer[] {
  return loadCustomers().filter((c) => !c.converted);
}

export function loyaltyCloseToReward(): CrmCustomer[] {
  return loadCustomers().filter((c) => c.converted && c.loyaltyProgress >= 7 && c.loyaltyProgress < 10);
}
