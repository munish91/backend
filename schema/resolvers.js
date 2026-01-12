import User from "../models/User.js";
import Task from "../models/Task.js";

const resolvers = {
  Query: {
    users: async () => await User.find(),
    tasks: async (_, { tab, search }) => {
      const filter = {};
      if (tab) filter.tab = tab;
      if (search) {
        filter.name = { $regex: search, $options: 'i' };
      }
      return await Task.find(filter);
    },
    task: async (_, { id }) => await Task.findById(id),
  },
  Mutation: {
    createUser: async (_, args) => {
      const user = new User(args);
      return await user.save();
    },

    createTask: async (_, args) => {
      const data = { ...args };
      if (data.startTime) data.startTime = new Date(data.startTime);
      if (data.endTime) data.endTime = new Date(data.endTime);
      const task = new Task(data);
      return await task.save();
    },

    updateTask: async (_, { id, ...rest }) => {
      const data = { ...rest };
      if (data.startTime) data.startTime = new Date(data.startTime);
      if (data.endTime) data.endTime = new Date(data.endTime);
      const updated = await Task.findByIdAndUpdate(id, data, { new: true });
      return updated;
    },

    deleteTask: async (_, { id }) => {
      const res = await Task.findByIdAndDelete(id);
      return res ? true : false;
    },
  },
};

export default resolvers;
