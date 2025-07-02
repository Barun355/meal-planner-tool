import { Router } from "express";
import { prisma } from "../db";
import { clerkClient, getAuth } from "@clerk/express";
import { RoleType } from "../types";
import { authorize } from "../middleware/auth.middleware";
import { Role } from "@prisma/client";

const router = Router();

router.get("/", authorize(["admin", "team"]), async (req, res) => {
  const { userId } = getAuth(req);
  const role = (await clerkClient.users.getUser(userId!)).publicMetadata
    ?.role as RoleType;

  console.log(role);

  try {
    const clients = await prisma.clients.findMany({
      select: {
        id: true,
        coachId: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!clients) {
      res
        .json({
          data: null,
          message: "No user found",
          error: "No user found",
        })
        .status(404);
    }

    const mapClient = clients.map((client) => {
      const userName =
        client.user.lastName !== ""
          ? (client.user.firstName.toLowerCase() as any) +
            "_" +
            (client.user.lastName.toLowerCase() as any)
          : (client.user.firstName.toLowerCase() as any);

      return {
        userName,
        id: client.id,
        coachId: client.coachId,
      };
    });

    if (mapClient.length === 0) {
      res
        .json({
          data: null,
          message: "No clients found",
          error: "No clients found",
        })
        .status(404);
      return;
    }

    res
      .json({
        data:
          role === "admin"
            ? mapClient
            : mapClient.filter((client) => client.coachId === userId),
        error: null,
        message: "client fetched success fully",
      })
      .status(200);
  } catch (error) {
    console.log(error);
    res
      .json({
        data: null,
        error: error instanceof Error ? error.message : "Server error",
        message: "client fetched success fully",
      })
      .status(500);
  }

  return;
});

router.post("/", authorize(["team", "admin"]), async (req, res) => {
  const { firstName, lastName, email, contactNumber, coachId } = req.body;

  if (!firstName && !lastName && !email && !contactNumber && !coachId) {
    res
      .json({
        data: null,
        message:
          "FirstName, LastName, Email, Assign Coach ID & ContactNumber are required",
        error:
          "FirstName, LastName, Email, Assign Coach ID & ContactNumber are required",
      })
      .status(401);
    return;
  }

  try {
    const existingClient = await prisma.users.findFirst({
      where: {
        email,
      },
      select: {
        id: true,
        client: {
          select: {
            id: true,
          },
        },
      },
    });
    console.log(existingClient);
    if (existingClient?.id && existingClient.client?.id) {
      res
        .json({
          data: null,
          message: "Client already exists",
          error: "Client already exists",
        })
        .status(401);
      return;
    }

    console.log(
      typeof [contactNumber],
      typeof contactNumber,
      String(contactNumber)
    );

    const username =
      lastName !== ""
        ? firstName.toLowerCase() + "_" + lastName.toLowerCase()
        : firstName.toLowerCase();

    const clerkUser = await clerkClient.users.createUser({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: username.trim(),
      password: `${firstName.toLowerCase()}@${
        email.toLowerCase().split("@")[0]
      }`,
      emailAddress: [email],
      skipPasswordChecks: true,
      publicMetadata: {
        role: Role.CLIENT.toLowerCase(),
      },
    });

    console.log("Client route POST: ", clerkUser);
    if (!clerkUser.id) {
      res
        .json({
          data: null,
          message: "Client not created. Server error",
          error: "Client not created. Server error",
        })
        .status(500);
      return;
    }

    const newUser = await prisma.users.create({
      data: {
        id: clerkUser.id,
        firstName: clerkUser?.firstName!,
        lastName: clerkUser?.lastName!,
        email: clerkUser?.emailAddresses[0].emailAddress,
        contactNumber: contactNumber,
        createdAt: new Date(clerkUser.createdAt),
        role: "CLIENT",
      },
    });

    console.log("Client route POST: ", newUser);

    if (!newUser.id) {
      res
        .json({
          data: null,
          message: "Client not created. Server error",
          error: "Client not created. Server error",
        })
        .status(500);
      return;
    }

    const newClient = await prisma.clients.create({
      data: {
        userId: clerkUser.id,
        coachId,
      },
    });

    console.log("Client route POST: ", newClient);

    if (!newClient.id) {
      res.json({
        data: null,
        message: "Client not created. Server error",
        error: "Client not created. Server error",
      });
      return;
    }

    res
      .json({
        data: newClient,
        messag: "Client created",
        error: null,
      })
      .status(200);
      return
  } catch (error) {
    console.log(error);
    res
      .json({
        data: null,
        message: "Client not created. Server error",
        error: error instanceof Error ? error.message : "Server error",
      })
      .status(500);
    return;
  }
});

export default router;
