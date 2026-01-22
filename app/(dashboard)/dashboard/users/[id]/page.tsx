const UserDetails = async ({ params }: { params: { id: string } }) => {
    const { id } = await params;

  return (
    <div>
        <h1>User Details for User ID: #{id}</h1>
    </div>
  );
}

export default UserDetails;