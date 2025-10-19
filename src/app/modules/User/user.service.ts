// import mongoose, { get } from "mongoose";
// import { ICustomer } from "../Customers/customers.interface";
// import { IUser } from "./user.interface";
// import { User } from "./user.model";
// import { AppError } from "../../Error/AppError";
// import httpStatus from "http-status";
// import { Customers } from "../Customers/customers.model";
// import { jwtHelper } from "../../utils/jwtHelper";
// import config from "../../config";
// import { UserRole } from "./user.contant";
// import { Admin } from "../Admin/admin.model";
// import { IAdmin } from "../Admin/admin.interface";

// import { v4 as uuidv4 } from "uuid";

// import QueryBuilder from "../../builder/QueryBuilder";
// import { Request } from "express";

// export const generateUserId = (name: string): string => {
//   const cleanName = name.trim().split(" ").join("").toLowerCase();
//   const shortUuid = uuidv4().slice(0, 6); // keep it short & readable
//   return `${cleanName}-${shortUuid}`;
// };

// //create-admin
// // const createAdmin = async (payload: any) => {
// //   const userName = generateUserId(payload.fullName);

// //   const existingUser = await User.findOne({ email: payload.email });
// //   if (existingUser) {
// //     throw new AppError(httpStatus.BAD_REQUEST, "User already exists");
// //   }

// //   const userData: Partial<IUser> = {};

// //   //user-data
// //   userData.email = payload.email;
// //   userData.contactNumber = payload.contactNumber;
// //   userData.password = payload.password;
// //   userData.role = UserRole.admin;

// //   const session = await mongoose.startSession();
// //   try {
// //     session.startTransaction();
// //     const createUser = await User.create([userData], { session });

// //     if (!createUser.length) {
// //       throw new AppError(httpStatus.BAD_REQUEST, "Account Registration failed");
// //     }

// //     if (createUser.length > 0) {
// //       payload.user = createUser[0]._id;
// //       const createAdmin = await Admin.create([payload], { session });

// //       if (!createAdmin.length) {
// //         throw new AppError(
// //           httpStatus.BAD_REQUEST,
// //           "Account Registration failed"
// //         );
// //       }

// //       await session.commitTransaction();
// //       await session.endSession();

// //       return createAdmin;
// //     }
// //   } catch (error: any) {
// //     await session.abortTransaction();
// //     await session.endSession();
// //     throw new Error(error);
// //   }
// // };

// //get all Admin
// // const getAllAdmin = async (query: Record<string, unknown>) => {
// //   const searchableFields = ["fullName", "email"];
// //   const adminQuery = await new QueryBuilder(
// //     Admin.find().populate("user"),
// //     query
// //   )
// //     .search(searchableFields)
// //     .filter()
// //     .sort()
// //     .pagination()
// //     .fields().modelQuery;

// //   const count = await new QueryBuilder(Admin.find(), query).countTotal();
// //   return {
// //     count,
// //     adminQuery,
// //   };
// // };

// //get all user
// // const getAllCustomersFromDB = async (query: Record<string, unknown>) => {
// //   const searchableFields = ['fullName', 'email', 'contactNumber', 'address']

// //   const customerQuery = await new QueryBuilder(
// //     Customers.find().populate('user'),
// //     query
// //   )
// //     .search(searchableFields)
// //     .filter()
// //     .sort()
// //     .pagination()
// //     .fields().modelQuery

// //   const count = await new QueryBuilder(Customers.find(), query).countTotal()

// //   return {
// //     count,
// //     customerQuery,
// //   }
// // }

// //Get me
// // const getMe = async (req: Request) => {
// //   const userID = req.user.userId

// //   const isUserExist = await User.findOne({ _id: userID })
// //   if (!isUserExist) {
// //     throw new AppError(httpStatus.BAD_REQUEST, 'User not found')
// //   }

// //   if (isUserExist.role === UserRole.admin) {
// //     const getProfile = await Admin.findOne({ user: isUserExist._id }).populate(
// //       'user'
// //     )
// //     return getProfile
// //   } else if (isUserExist.role === UserRole.customer) {
// //     const getProfile = await Customers.findOne({
// //       user: isUserExist._id,
// //     }).populate('user')
// //     return getProfile
// //   } else if (isUserExist.role === UserRole.superAdmin) {
// //     const superAdminProfile = await User.findOne(
// //       { _id: userID },
// //       { email: 1, contactNumber: 1, role: 1, _id: 0 }
// //     )
// //     return superAdminProfile
// //   }
// // }

// //soft delete
// // const deleteUser = async (id: string) => {
// //   const _id = id
// //   const isUserExist = await User.findById(_id)
// //   if (!isUserExist) {
// //     throw new AppError(httpStatus.BAD_REQUEST, 'User not found')
// //   }

// //   const session = await mongoose.startSession()
// //   try {
// //     session.startTransaction()

// //     if (isUserExist.role === UserRole.customer) {
// //       await User.updateOne(
// //         { _id: _id },
// //         { $set: { isDeleted: true, status: 'INACTIVE' } },
// //         { session }
// //       )
// //       await Customers.updateOne(
// //         { user: _id },
// //         { $set: { isDeleted: true } },
// //         { session }
// //       )
// //     } else if (isUserExist.role === UserRole.admin) {
// //       await User.updateOne(
// //         { _id: _id },
// //         { $set: { isDeleted: true, status: 'INACTIVE' } },
// //         { session }
// //       )
// //       await Admin.updateOne(
// //         { user: _id },
// //         { $set: { isDeleted: true } },
// //         { session }
// //       )
// //     }
// //     await session.commitTransaction()
// //     await session.endSession()
// //   } catch (error) {
// //     await session.abortTransaction()
// //     await session.endSession()
// //     throw new AppError(httpStatus.BAD_REQUEST, 'User delete failed')
// //   }
// // }

// // const updateMyProfile = async (req: Request) => {
// //   const { userId } = req.user
// //   const payload = req.body

// //   if (req.file) {
// //     payload.profileImage = req.file.path
// //   }

// //   const user = await User.findById(userId)
// //   if (!user) {
// //     throw new AppError(httpStatus.NOT_FOUND, 'User not found')
// //   }

// //   const customer = await Customers.findOne({ user: userId })
// //   if (!customer) {
// //     throw new AppError(httpStatus.NOT_FOUND, 'Customer not found')
// //   }

// //   const filteredPayload = Object.entries(payload).reduce(
// //     (acc, [key, value]) => {
// //       if (value !== undefined && value !== null && value !== '') {
// //         acc[key] = value
// //       }
// //       return acc
// //     },
// //     {} as Record<string, any>
// //   )

// //   const updatedCustomer = await Customers.findOneAndUpdate(
// //     { user: userId },
// //     filteredPayload,
// //     {
// //       new: true,
// //     }
// //   )

// //   return updatedCustomer
// // }

// // const updateUserProfileByAdmin = async (req: Request) => {
// //   const { id } = req.params
// //   const payload = req.body

// //   if (req.file) {
// //     payload.profileImage = req.file.path
// //   }

// //   const userToUpdate = await User.findById(id)
// //   if (!userToUpdate) {
// //     throw new AppError(httpStatus.NOT_FOUND, 'User not found')
// //   }

// //   if (!['admin', 'customer'].includes(userToUpdate.role)) {
// //     throw new AppError(
// //       httpStatus.FORBIDDEN,
// //       'Only admin or customer can be updated'
// //     )
// //   }

// //   const filteredPayload = Object.entries(payload).reduce(
// //     (acc, [key, value]) => {
// //       if (value !== undefined && value !== null && value !== '') {
// //         acc[key] = value
// //       }
// //       return acc
// //     },
// //     {} as Record<string, any>
// //   )

// //   const updatedUser = await User.findByIdAndUpdate(id, filteredPayload, {
// //     new: true,
// //   }).select('-password')

// //   return updatedUser
// // }

// export const UserService = {
//   registerUser,

//   // createAdmin,
//   // getAllCustomersFromDB,
//   // getMe,
//   // deleteUser,
//   // getAllAdmin,
//   // updateMyProfile,
//   // updateUserProfileByAdmin,
// };
