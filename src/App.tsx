import { useState, useEffect } from 'react';

// ============================================
// WARM UP: Props Basics
// ============================================
// Goal: Understand how to pass data to a child component
// MIS Context: Creating a reusable "Status Badge" for a dashboard

// 1. Create a UserBadge component that accepts 'name' and 'role' as props
// 2. If the role is 'Admin', make the background red. If 'User', make it blue. - DONE

const UserBadge = ({ name, role }) => {
  const style = {
    padding: "5px 10px",
    borderRadius: "4px",
    color: "white",
    backgroundColor: role === "Admin" ? "red" : "blue",
    margin: "5px",
  };

  return <span style={style}>{name} ({role})</span>;
};


function WarmUp() {
  return (
    <div>
      <h3>User Badges</h3>
      <UserBadge name="Sarah Smith" role="Admin" />
      <UserBadge name="John Doe" role="User" />
    </div>
  );
}


// ============================================
// CHALLENGE 1: Component Decomposition (The Card Pattern)
// ============================================
// Goal: Break a list into a parent (Grid) and child (Card)
// MIS Context: Displaying an employee directory or product catalog

const productsData = [
  { id: 1, name: 'Laptop', price: 999, stock: 5 },
  { id: 2, name: 'Mouse', price: 25, stock: 0 },
  { id: 3, name: 'Keyboard', price: 75, stock: 12 },
];

// TODO: Finish this child component - DONE
function ProductCard({ product }) {
  const { name, price, stock } = product;

  // TODO: Render product details - DONE
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '10px',
      margin: '10px',
      borderRadius: '8px',
      width: '150px'
    }}>
      <h4>{name}</h4>
      <p>Price: ${price}</p>

      {stock > 0 ? (
        <p>In Stock: {stock}</p>
      ) : (
        <p style={{ color: 'red', fontWeight: 'bold' }}>Out of Stock</p> // TODO: If stock is 0, display "Out of Stock" in red - DONE
      )}
    </div>
  );
}


function ProductGrid() {
  return (
    <div>
      <h3>Product Inventory</h3>
      <div style={{ display: 'flex' }}>
        {productsData.map(product => (
          // TODO: Render the ProductCard here and pass the product prop - DONE
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}


// ============================================
// CHALLENGE 2: Passing Events Up (Callback Props)
// ============================================
// Goal: A button in a child component triggers a function in the Parent
// MIS Context: A 'Delete' button inside a table row

function TableRow({ item, onDelete }) {
  return (
    <tr>
      <td>{item.name}</td>
      <td>{item.category}</td>
      <td>
        {/* TODO: When clicked, call onDelete with the item's ID - DONE */}
        <button onClick={() => {onDelete(item.id)}}>Delete</button>
      </td>
    </tr>
  );
}

function InventoryTable() {
  const [items, setItems] = useState([
    { id: 101, name: 'Dell XPS', category: 'Computers' },
    { id: 102, name: 'Office Chair', category: 'Furniture' },
  ]);

  const handleDelete = (id) => {
    // TODO: Filter out the item with this ID - DNOE
    console.log("Deleting ID:", id);
    setItems((prev) => prev.filter(item => item.id !== id));
  };

  return (
    <table>
      <thead>
        <tr><th>Name</th><th>Category</th><th>Action</th></tr>
      </thead>
      <tbody>
        {items.map(item => (
          <TableRow 
            key={item.id} 
            item={item} 
            // TODO: Pass the handleDelete function down - IT WAS ALREADY DONE
            onDelete={handleDelete}
          />
        ))}
      </tbody>
    </table>
  );
}


// ============================================
// CHALLENGE 3: Live Search (useEffect with Dependencies)
// ============================================
// Goal: Fetch data whenever the search input changes
// MIS Context: A search bar that queries an API as you type

function LiveSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // TODO: Write a useEffect that runs whenever `searchTerm` changes. - DONE
  // 1. If searchTerm is empty, clear results and return. - DONE
  // 2. Set isSearching to true. - DONE
  // 3. Simulate an API call (setTimeout). - DONE
  // 4. Filter the mockDatabase based on the name. - DONE
  
  const mockDatabase = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 'Date'];

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setResults([]);
      return;
    }

    setIsSearching(true);

    const timeout = setTimeout(() => {
      const filtered = mockDatabase.filter(item =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
      );

      setResults(filtered);
      setIsSearching(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchTerm]); // <--- Dependency Array is key!

  return (
    <div>
      <input 
        type="text"
        placeholder="Search fruits..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {isSearching && <p>Searching...</p>}
      <ul>
        {results.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}


// ============================================
// CHALLENGE 4: Sortable Data Table (Derived State)
// ============================================
// Goal: Sort data without mutating the original state
// MIS Context: Clicking table headers to sort reports by Value or Date

function SortableTable() {
  const [sales, setSales] = useState([
    { id: 1, agent: 'Alice', amount: 500 },
    { id: 2, agent: 'Bob', amount: 1200 },
    { id: 3, agent: 'Charlie', amount: 800 },
  ]);
  const [sortConfig, setSortConfig] = useState(null); // e.g., { key: 'amount', direction: 'ascending' }

  // TODO: Create a "sortedSales" variable. - DONE
  // Hint: Use [...sales].sort(...) to avoid mutating the state directly
  const sortedSales = (() => {
    let sorted = [...sales];
    if (!sortConfig) return sorted;

    sorted.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key])
        return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key])
        return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  })();



  const handleSort = (key) => {
    // TODO: Update sortConfig. - DONE
    // If clicking the same key, toggle direction. If new key, set to ascending.
    setSortConfig(prev => {
      if (prev?.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };

  return (
    <div>
      <h3>Sales Report</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th onClick={() => handleSort('agent')}>
              Agent {sortConfig?.key === 'agent' ? (sortConfig.direction === 'asc' ? '↓' : '↑') : ''}
            </th>
            <th onClick={() => handleSort('amount')}>
              Amount {sortConfig?.key === 'amount' ? (sortConfig.direction === 'asc' ? '↓' : '↑') : ''}
            </th>
          </tr>
        </thead>
        <tbody>
          {/* TODO: Map through sortedSales instead of sales - DONE*/}
          {sortedSales.map(sale => (
            <tr key={sale.id}>
              <td>{sale.agent}</td>
              <td>${sale.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



// ============================================
// FINAL BOSS: The Admin Dashboard
// ============================================
// Requirements:
// i moved the requirements where they are implemented.

// 3. Create a SearchBar component to filter users by name. - DONE
function SearchBar({ value, onChange }) {
  return (
    <input
    type="text"
    placeholder="Search users..."
    value={value}
    onChange={(e) => onChange(e.target.value)}
    style={{ padding: '8px', width: '250px', marginBottom: '20px' }}
    />
  );
}

// 4. Render users in a UserGrid component. - DONE
function UserCard({ user }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      margin: '10px',
      width: '220px',
      background: '#fafafa'
    }}>
      <h4>{user.name}</h4>
      <p>{user.username}</p>
      <p style={{ fontSize: '12px', color: 'gray' }}>{user.email}</p>

      {/* 5. Each UserCard must have a "View Details" button (just alert(user.email) for now). - DONE */}
      <button onClick={() => alert(user.email)}>View Details</button>
    </div>
  );
}

function UserGrid({ users }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {users.map(u => <UserCard key={u.id} user={u} />)}
    </div>
  );
}

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  
  // 1. Fetch users from 'https://jsonplaceholder.typicode.com/users' on mount. - DONE
  useEffect(() => {
    async function fetchUsers() {
      await new Promise(resolve => setTimeout(resolve, 500)); // to show loading spinner
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await res.json();
      setUsers(data);
      setFiltered(data);
      setLoading(false);
    }
    fetchUsers();
  }, []);
  
  useEffect(() => {
    const f = users.filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(f);
  }, [search, users]);
  
  // 2. Show a loading spinner while fetching. - DONE
  const loadingSpinnerStyles: { [key: string]: React.CSSProperties } = {
    wrapper: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },
    spinner: {
      width: "32px",
      height: "32px",
      border: "4px solid #ccc",
      borderTop: "4px solid #007bff",
      borderRadius: "50%",
      animation: "spin 0.8s linear infinite",
    },
  };
  
  if (loading) return (
    <>
    <div style={loadingSpinnerStyles.wrapper}>
      <div style={loadingSpinnerStyles.spinner}></div>
    </div>
    <style> 
    {`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
        }
        `}
    </style>
    </>
  );
  
  
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <SearchBar value={search} onChange={setSearch} />

      {filtered.length === 0 ? (
      // 6. Display a "No Results Found" message if the filter returns nothing. - DONE
        <p>No Results Found</p>
      ) : (
        <UserGrid users={filtered} />
      )}
    </div>
  );
}



export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Week 2: Data Flow & Components</h1>
      <WarmUp />
      {/* I also added some margins here */}
      <div style={{ margin: '20px 0' }}></div>
      <ProductGrid />
      <div style={{ margin: '20px 0' }}></div>
      <InventoryTable />
      <div style={{ margin: '20px 0' }}></div>
      <LiveSearch />
      <div style={{ margin: '20px 0' }}></div>
      <SortableTable />
      <div style={{ margin: '20px 0' }}></div>
      <AdminDashboard />
    </div>
  );
}