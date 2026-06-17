import prisma from "../config/prisma.js";
import { onlineUsers, getIO } from "../socket/socket.js";

export const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.userId;

    const { receiverId, text } = req.body;

    // Find existing conversation
    let conversation = await prisma.conversation.findFirst({
      where: {
        OR: [
          {
            userOneId: senderId,
            userTwoId: receiverId,
          },
          {
            userOneId: receiverId,
            userTwoId: senderId,
          },
        ],
      },
    });

    // Create conversation if not exists
    if (!conversation) {
      conversation = await prisma.conversation.create({
        data: {
          userOneId: senderId,
          userTwoId: receiverId,
        },
      });
    }

    // Create message
    const receiverSocketId = onlineUsers.get(receiverId);

    const message = await prisma.message.create({
      data: {
        text,
        senderId,
        conversationId: conversation.id,

        isDelivered: !!receiverSocketId,
      },
    });

    // Real-time emit
    if (receiverSocketId) {
      getIO().to(receiverSocketId).emit("newMessage", message);
    }

    res.status(201).json(message);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};
export const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const messages = await prisma.message.findMany({
      where: {
        conversationId: Number(conversationId),
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return res.status(200).json(messages);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getConversations = async (req, res) => {
  try {
    const userId = req.user.userId;

    const conversations = await prisma.conversation.findMany({
      where: {
        OR: [{ userOneId: userId }, { userTwoId: userId }],
      },

      include: {
        userOne: {
          select: {
            id: true,
            username: true,
          },
        },

        userTwo: {
          select: {
            id: true,
            username: true,
          },
        },

        messages: {
          orderBy: {
            createdAt: "desc",
          },
          take: 1,
        },
      },

      orderBy: {
        messages: {
          _count: "desc",
        },
      },
    });

    return res.status(200).json(conversations);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
