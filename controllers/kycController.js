import User from '../models/User.js';
export const uploadKYC = async (req, res) => {
  try {
    if (!req.files) return res.status(400).json({ message: 'No files uploaded' });

    const filePaths = req.files.map(file => file.path);
    req.user.kycDocuments = filePaths;
    req.user.kycStatus = 'pending';
    await req.user.save();

    res.status(200).json({ message: 'KYC documents uploaded', files: filePaths });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getKYCStatus = async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const users = await User.find().select('name email kycStatus kycDocuments');
      return res.json(users);
    } else {
      return res.json({
      kycStatus: req.user.kycStatus,
      kycDocuments: req.user.kycDocuments
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const approveKYC = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.kycStatus = 'approved';
    await user.save();
    res.json({ message: 'KYC approved', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const rejectKYC = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.kycStatus = 'rejected';
    await user.save();
    res.json({ message: 'KYC rejected', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};