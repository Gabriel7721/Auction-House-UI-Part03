import { User } from "./auth";

export type ProductCondition = "new" | "used" | "refurbished";
export type ProductStatus = "draft" | "active" | "sold" | "cancelled";

export type Product = {
  ID: number;
  SellerID: number;
  CategoryID: number;
  Title: string;
  Description: string;
  Images: string[];
  Condition: ProductCondition;
  Status: ProductStatus;
  CreatedAt?: string;
  UpdatedAt?: string;

  Seller?: User;
  Category?: Category;
  // Auction: Auction;
};

export type Category = {
  ID: number;
  Name: string;
  Slug: string;
};

export type AuctionStatus = "scheduled" | "live" | "ended" | "cancelled";

export type Auction = {
  ID: number;
  ProductID: number;
  SellerID: number;

  StartPrice: number;
  ReservePrice?: number;
  BuyNowPrice?: number;
  CurrentPrice: number;
  BidIncrement: number;

  StartsAt: string;
  EndsAt: string;
  Status: AuctionStatus;
  WinnerID?: number;

  CreatedAt?: string;
  UpdatedAt?: string;

  Product?: Product;
  Seller?: User;
  Winner?: User | null;
};

export type Bid = {
  ID: number;
  AuctionID: number;
  UserID: number;
  Amount: number;
  CreatedAt: string;

  Auction?: Auction;
  User?: User;
};

export type Watchlist = {
  ID: number;
  UserID: number;
  AuctionID: number;
  CreatedAt: string;

  Auction?: Auction;
};

export type CreateAuctionRequest = {
  Title: string;
  Description: string;
  CategoryID: number;
  Condition: ProductCondition;
  Images: string[];

  StartPrice: number;
  ReservePrice?: number | null;
  BuyNowPrice?: number | null;
  BidIncrement: number;
  StartsAt: string;
  EndsAt: string;
};

export type UpdateAuctionRequest = Partial<CreateAuctionRequest>;

export type PlaceBidRequest = {
  Amount: number;
};

export type AuctionQuery = {
  Page?: number;
  Limit?: number;
  Search?: string;
  CategoryID?: number;
  Status?: AuctionStatus;
  MinPrice?: number;
  MaxPrice?: number;
  EndingSoon?: boolean;
  SellerID?: number;
};

export type PaginatedResponse = {
  Data: Auction[];
  Page: number;
  Limit: number;
  Total: number;
  TotalPages: number;
};
